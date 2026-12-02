// The downloads of the Rust builds. /api/linux.json (written by LINUX_BUILDS)
// has their versions in "rust", by directory: latest for the nightly, rust-1.28
// for a pre-release. The file names follow from the directory. An element keeps
// its content when the JSON has no such build.
//   <span class="om-builds" data-platform="windows|mac" data-dir="latest|prerelease">:
//     links to the files of the build; prerelease is the newest build that is
//     not the nightly.
//   <span class="om-builds-version" data-dir="...">: its version.
//   #tarball-arch, #tarball-version: the Linux tarballs; the version goes into
//     #tarball-version-number, the links into #tarball-links, the URL into
//     .om-builds-url, the command into #tarball-run.
(function () {
  var base = "https://build.openmodelica.org/omc/builds/";

  function seriesKey(dir) {
    var m = dir.match(/([0-9]+)\.([0-9]+)$/);
    return m ? parseInt(m[1]) * 1000 + parseInt(m[2]) : -1;
  }
  function resolve(rust, dir) {
    if (dir != "prerelease") {
      return rust[dir] ? dir : null;
    }
    return Object.keys(rust)
      .filter((d) => d != "latest")
      .sort((a, b) => seriesKey(b) - seriesKey(a))[0];
  }
  function link(path, name, ext) {
    return '<a href="' + base + path + "/" + name + '">.' + ext + "</a>";
  }
  function files(platform, dir) {
    if (platform == "windows") {
      var w = "windows/" + dir;
      return (
        "installer (" +
        link(w, "OpenModelica-" + dir + "-x86_64-windows.exe", "exe") +
        ", " +
        link(w, "OpenModelica-" + dir + "-x86_64-windows.msi", "msi") +
        "), command-line only (" +
        link(w, "OpenModelica-CLI-" + dir + "-x86_64-windows.zip", "zip") +
        ")"
      );
    }
    var m = "mac/binaries/" + dir;
    return (
      "disk image (" +
      link(m, "OpenModelica-" + dir + "-macos-universal.dmg", "dmg") +
      "), command-line only (" +
      link(m, "OpenModelica-CLI-" + dir + "-macos-universal.tar.gz", "tar.gz") +
      ")"
    );
  }
  function detectArch() {
    var fallback = /aarch64|arm64/i.test(navigator.platform || "") ? "aarch64" : "x86_64";
    if (!navigator.userAgentData || !navigator.userAgentData.getHighEntropyValues) {
      return Promise.resolve(fallback);
    }
    return navigator.userAgentData
      .getHighEntropyValues(["architecture"])
      .then((a) => (a.architecture == "arm" ? "aarch64" : a.architecture == "x86" ? "x86_64" : fallback))
      .catch(() => fallback);
  }
  function tarballs(rust) {
    var archSelect = document.getElementById("tarball-arch");
    var versionSelect = document.getElementById("tarball-version");
    if (!archSelect || !versionSelect) {
      return;
    }
    var dirs = Object.keys(rust).sort((a, b) => (a == "latest" ? -1 : b == "latest" ? 1 : seriesKey(b) - seriesKey(a)));
    if (!dirs.length) {
      return;
    }
    var series = dirs.length > 2;
    versionSelect.innerHTML = dirs
      .map(function (d) {
        var label = d == "latest" ? "nightly" : "pre-release" + (series ? " " + d.replace(/^rust-/, "") : "");
        return '<option value="' + d + '">' + label + "</option>";
      })
      .join("");
    var update = function () {
      var dir = versionSelect.value;
      var arch = archSelect.value;
      document.getElementById("tarball-version-number").innerHTML = "<strong>" + rust[dir] + "</strong>";
      var path = "linux/" + dir;
      var all = "OpenModelica-" + dir + "-x86_64-linux.tar.gz";
      var cli = "OpenModelica-CLI-" + dir + "-" + arch + "-linux.tar.gz";
      document.getElementById("tarball-links").innerHTML =
        (arch == "x86_64" ? "all tools (" + link(path, all, "tar.gz") + "), " : "") +
        "command-line only (" +
        link(path, cli, "tar.gz") +
        ")";
      document.querySelectorAll(".om-builds-url").forEach(function (e) {
        e.textContent = base + path + "/" + (arch == "x86_64" ? all : cli);
      });
      document.getElementById("tarball-run").textContent =
        arch == "x86_64" ? "~/openmodelica/bin/OMEdit" : "~/openmodelica/bin/omc --version";
    };
    archSelect.onchange = update;
    versionSelect.onchange = update;
    update();
    detectArch().then(function (arch) {
      archSelect.value = arch;
      update();
    });
  }

  fetch("/api/linux.json")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then(function (data) {
      var rust = data.rust || {};
      document.querySelectorAll(".om-builds").forEach(function (e) {
        var dir = resolve(rust, e.dataset.dir);
        if (dir) {
          e.innerHTML = files(e.dataset.platform, dir);
        }
      });
      document.querySelectorAll(".om-builds-version").forEach(function (e) {
        var dir = resolve(rust, e.dataset.dir);
        if (dir) {
          e.textContent = rust[dir];
        }
      });
      tarballs(rust);
    })
    .catch((e) => console.log("No Rust builds: " + e));
})();
