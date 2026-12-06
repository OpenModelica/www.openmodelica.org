// The downloads of the Rust builds. /api/linux.json (written by LINUX_BUILDS)
// has their versions in "rust", by directory: latest for the nightly, rust-1.28
// for a pre-release. The file names follow from the directory. An element keeps
// its content when the JSON has no such build.
//   <span class="om-builds" data-platform="windows|mac" data-dir="latest|prerelease">:
//     links to the files of the build; prerelease is the newest build that is
//     not the nightly.
//   <span class="om-builds-version" data-dir="...">: its version.
// The Windows and Linux zips are for openmodelicaup, which the pages describe.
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
    })
    .catch((e) => console.log("No Rust builds: " + e));
})();
