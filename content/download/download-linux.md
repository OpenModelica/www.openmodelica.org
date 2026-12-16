---
title: "Download Linux"
donate: true
toc: true
---

Official Release
: * contains only validated new features
  * intended for productive usage
  * latest official release **<span id="omc-version-release">{{< param "current_version.release" >}}</span>** ([commit history](https://github.com/OpenModelica/OpenModelica/commits/{{< param "current_branch.release" >}})) ([release notes](https://github.com/OpenModelica/OpenModelica/releases/tag/v{{< param "current_version.release" >}}))

Stable Development
: * dev.xx versions are released during development when the performance is sufficiently stable; they contain bug fixes and some new features that still need to be validated
  * dev.beta.xx versions are released in preparation to official releases for testing; no new features are added to beta versions, only bug fixes
  * latest stable release: **<span id="omc-version-stable">{{< param "current_version.stable" >}}</span>** ([commit history](https://github.com/OpenModelica/OpenModelica/commits/{{< param "current_branch.stable" >}})) ([release notes](https://github.com/OpenModelica/OpenModelica/releases/tag/v{{< param "current_version.stable" >}}))

Nightly Build
: * built daily with the latest additions to the code base that pass the standard regression tests ([commit history](https://github.com/OpenModelica/OpenModelica/commits/{{< param "current_branch.nightly" >}}))
  * intended to make the latest developments and enhancements available for testers and developers, not for productive usage
  * features that are not subject to regression testing may get broken between one nightly build and the next
  * built with the new Rust version of the OpenModelica compiler, which is not yet used in the official releases
  * current nightly builds **<span id="omc-version-nightly">{{< param "current_version.nightly" >}}</span>**

## Debian / Ubuntu Packages

<script>
var getJSON = function(url, callback) {
  var xhr = new XMLHttpRequest();
  xhr.open('GET', url, true);
  xhr.responseType = 'json';
  xhr.onload = function() {
  var status = xhr.status;
  if (status === 200) {
    callback(null, xhr.response);
  } else {
    callback(status, xhr.response);
  }
  };
  xhr.send();
};
var omLinuxAPIData;
function escapeHtml(unsafe)
{
  return unsafe
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/\\/g, "&bsol;")
         .replace(/'/g, "&#039;");
}
// The Rust builds (openmodelica-nightly and the release series in
// omLinuxAPIData.universal) are in the APT suite "universal" and in
// rpm/universal, for every distribution; arm64 and the distributions in
// omLinuxAPIData.cli have only the command-line tools.
var universalArchs = ["amd64", "arm64"];
var universalPackages = function() {
  return omLinuxAPIData.universal || ["openmodelica-nightly"];
};
var universalInstall = function(pkg, arch, os) {
  return arch == "amd64" && !(omLinuxAPIData.cli || []).includes(os) ? pkg + "-gui" : pkg;
};
var nonEmpty = function(lists) {
  return Object.keys(lists).filter(key => Object.values(lists[key]).flat().length > 0);
};
var selectedDebArchValue = function() {
  var value = document.getElementById("deb-arch-select").value;
  return value.startsWith("$") ? "amd64" : value;
};
var selectedDebUniversal = function() {
  var branch = document.getElementById("deb-branch-select").value;
  return branch == "nightly" ? "openmodelica-nightly" : (universalPackages().includes(branch) ? branch : null);
};
var addDebUniversalBranches = function() {
  var nightly = document.querySelector('#deb-branch-select option[value="nightly"]');
  universalPackages().filter(p => p != "openmodelica-nightly").forEach(function (p) {
    nightly.insertAdjacentHTML("beforebegin", '<option value="'+p+'">'+p.replace(/^openmodelica-/, "")+'</option>');
  });
};
var selectedDebArch = function() {
  var archSelect = document.getElementById("deb-arch-select");
  document.getElementById("deb-arch").innerHTML = archSelect.value;
  var codenameSelect = ['<option value="$('+escapeHtml('cat /etc/os-release | grep "\\(UBUNTU\\\\|DEBIAN\\\\|VERSION\\)_CODENAME" | sort | cut -d= -f 2 | head -1')+')" selected>(auto)</option>'];
  var value = selectedDebArchValue();
  codenameSelect = codenameSelect.concat(omLinuxAPIData.deb[value].map(key => '<option value="'+key+'">'+key+'</option>'));
  document.getElementById("deb-codename-select").innerHTML=codenameSelect.join("\n");
  var universalArch = universalArchs.includes(value);
  document.querySelectorAll('#deb-branch-select option').forEach(function (o) {
    if (o.value == "nightly" || universalPackages().includes(o.value)) {
      o.disabled = !universalArch;
    }
  });
  if (!universalArch && selectedDebUniversal()) {
    document.getElementById("deb-branch-select").value = "stable";
  }
  selectedDebCodename();
};
var selectedRpmArch = function() {
  var archSelect = document.getElementById("rpm-arch-select");
  var codenameSelect = [];
  var value = archSelect.value;
  codenameSelect = codenameSelect.concat(nonEmpty(omLinuxAPIData.rpm[value]).reverse().map(key => '<option value="'+key+'">'+key+'</option>'));
  document.getElementById("rpm-codename-select").innerHTML=codenameSelect.join("\n");
  selectedRpmCodename();
};
var detectedArch = function(debArch) {
  var debArchSelect = ['<option value="$(dpkg --print-architecture)">(auto)</option>'];
  debArchSelect = debArchSelect.concat(nonEmpty(omLinuxAPIData.deb).map(function (key) {
    return '<option value="'+key+(key==debArch ? '" selected' : '"')+'>'+key+'</option>'
  }));
  var rpmArchSelect = [];
  rpmArchSelect = rpmArchSelect.concat(nonEmpty(omLinuxAPIData.rpm).map(function (key) {
    return '<option value="'+key+(key==debArch ? '" selected' : '"')+'>'+key+'</option>'
  }));
  document.getElementById("deb-arch-select").innerHTML=debArchSelect.join("\n");
  document.getElementById("rpm-arch-select").innerHTML=rpmArchSelect.join("\n");
  selectedDebArch();
  selectedRpmArch();
}
var selectedDebCodename = function() {
  var codenameSelect = document.getElementById("deb-codename-select");
  var pkg = selectedDebUniversal();
  codenameSelect.disabled = pkg != null;
  document.querySelectorAll('#deb-arch-select option').forEach(function (o) {
    o.disabled = pkg != null && !o.value.startsWith("$") && !universalArchs.includes(o.value);
  });
  document.getElementById("deb-codename").innerHTML=pkg ? "universal" : codenameSelect.value;
  document.getElementById("deb-branch").innerHTML=pkg ? "main" : document.getElementById("deb-branch-select").value;
  document.getElementById("deb-install").innerHTML=pkg ? universalInstall(pkg, selectedDebArchValue()) : "openmodelica";
  document.getElementById("deb-install-cli").innerHTML=pkg ? pkg : "--no-install-recommends omc";
  document.getElementById("deb-c-only").style.display=pkg ? "none" : "";
};
var selectedRpmCodename = function() {
  var codeNameValue=document.getElementById("rpm-codename-select").value;
  var addRepoCommand=(codeNameValue.startsWith("fc") && parseInt(codeNameValue.substring(2)) >= 41 ? "addrepo --from-repofile=" : "--add-repo ");
  document.getElementById("rpm-os-add-repo-command").innerHTML=addRepoCommand;
  var codenameSelect = [];
  var archValue = document.getElementById("rpm-arch-select").value;
  var collator = new Intl.Collator(undefined, {numeric: true, sensitivity: 'base'});
  var list = omLinuxAPIData.rpm[archValue][codeNameValue];
  var universal = universalPackages();
  var branches = list.filter(b => !universal.includes(b)).sort(collator.compare).reverse().concat(universal.filter(b => list.includes(b)));
  codenameSelect = codenameSelect.concat(branches.map(key => '<option value="'+key+'">'+key+'</option>'));
  var specifics = document.getElementById(codeNameValue+"-specifics");
  document.getElementById("el-specifics-container").innerHTML=specifics ? specifics.innerHTML : "";
  document.getElementById("rpm-branch-select").innerHTML=codenameSelect.join("\n");
  selectedRpmBranch();
};
var selectedBranch = function() {
  selectedDebCodename();
}
var selectedRpmBranch = function() {
  var branch = document.getElementById("rpm-branch-select").value;
  var universal = universalPackages().includes(branch);
  document.getElementById("rpm-os").innerHTML=universal ? "universal" : document.getElementById("rpm-codename-select").value;
  document.getElementById("rpm-repo-file").innerHTML=universal ? "openmodelica-universal.repo" : "omc.repo";
  document.getElementById("rpm-branch").innerHTML=universal ? universalInstall(branch, document.getElementById("rpm-arch-select").value, document.getElementById("rpm-codename-select").value) : branch;
}
getJSON('/api/linux.json', function(err, data) {
  omLinuxAPIData = data;
  var debOSNames = "";
  if (err !== null) {
    debOSNames = "Failed to load list of OSes: " + err;
  } else {
    debOSNames = omLinuxAPIData["deb"]["amd64"].join(", ");
    addDebUniversalBranches();
    try {
      var arch = navigator.userAgentData.getHighEntropyValues([ "architecture", "bitness" ]);
      arch.then(function (arch) {
        console.log(arch);
        var debArch = "amd64";
        if (arch.architecture == 'x86') {
          if (arch.bitness == 64) {
            debArch = "amd64";
          }
          if (arch.bitness == 32) {
            debArch = "i386";
          }
        } else if (arch.architecture == 'arm') {
          if (arch.bitness == 64) {
            debArch = "arm64";
          }
          if (arch.bitness == 32) {
            debArch = "armhf";
          }
        }
        detectedArch(debArch);
      });
    } catch (error) {
      console.error(error);
      detectedArch("amd64");
    }
  }
  document.getElementById("debian-os-names").innerHTML=debOSNames;
  document.getElementById("omc-version-release").innerHTML=omLinuxAPIData.version.release;
  document.getElementById("omc-version-stable").innerHTML=omLinuxAPIData.version.stable;
  document.getElementById("omc-version-nightly").innerHTML=omLinuxAPIData.version.nightly;
});
</script>

<img src="/images/ubuntu-logo.gif" alt="Ubuntu" width="80" height="80" /> <img src="/images/debian_splash.png" alt="Debian" width="80" height="80" />

We provide .deb packages for the following Debian and Ubuntu versions:
<span id="debian-os-names">LTS versions of both and non-LTS versions of the latest Ubuntu (x86, amd64, and armv7).
You can also check the [full list including latest update](https://build.openmodelica.org/apt/dists/)</span>.

Source packages are also provided if your distribution is too old (or still not released yet) for the binary packages.
Older distributions may not have all build dependencies used by omc, but can still be built.
Some older distributions still have binary packages, but are no longer maintained.
Note that armhf packages are only available for more recent versions of Ubuntu (and not Debian at all).

Use the following lines in a shell to update your packages and install the certificate signing the OpenModelica packages:

```bash
sudo apt-get update
sudo apt-get install ca-certificates curl gnupg
curl -fsSL https://build.openmodelica.org/apt/openmodelica.asc | \
  sudo gpg --dearmor -o /usr/share/keyrings/openmodelica-keyring.gpg
sudo chmod a+r /usr/share/keyrings/openmodelica-keyring.gpg
```

Then update your sources.list using the lines below.
Choose your CPU architecture, OS and preferred release branch to follow.
If you are unsure, select the auto options and the **stable** release branch.
If your OS is not in the list, it is probably outdated and you might be able install an older version using the auto option, or it is a recent Debian/Ubuntu release not yet on the list (contact us to get it added once there is a release candidate for the OS), or you are running Mint Linux (use the corresponding Debian/Ubuntu upstream release; check /etc/os-release to see which one or use the auto option).

CPU architecture <select label="CPU architecture" id="deb-arch-select" onChange="selectedDebArch()"></select>
OS <select id="deb-codename-select" onChange="selectedDebCodename()"></select>
Release branch <select id="deb-branch-select" onChange="selectedBranch()">
  <option value="release">release</option>
  <option value="stable" selected>stable</option>
  <option value="nightly">nightly</option>
</select>

<div class="highlight"><pre tabindex="0" class="chroma">
<code>echo "deb [arch=<span id="deb-arch">$(dpkg --print-architecture)</span> signed-by=/usr/share/keyrings/openmodelica-keyring.gpg] \
  https://build.openmodelica.org/apt \
  <span id="deb-codename">$(cat /etc/os-release | grep "\(UBUNTU\\|DEBIAN\\|VERSION\)_CODENAME" | sort | cut -d= -f 2 | head -1)</span> \
  <span id="deb-branch">stable</span>" | sudo tee /etc/apt/sources.list.d/openmodelica.list</code>
</pre></div>

Then update and install OpenModelica:

<div class="highlight"><pre tabindex="0" class="chroma">
<code>sudo apt update
sudo apt install <span id="deb-install">openmodelica</span></code>
</pre></div>

For a smaller installation without graphical clients:

<div class="highlight"><pre tabindex="0" class="chroma">
<code>sudo apt install <span id="deb-install-cli">--no-install-recommends omc</span></code>
</pre></div>

### Modelica libraries

There is a package manager for Modelica libraries built into the scripting interface and the OMEdit graphical user interface.
See the [documentation](/doc/OpenModelicaUsersGuide/latest/packagemanager.html) for details.

<div id="deb-c-only">

#### Offline Installation

If you install OpenModelica from a USB stick in a place without Internet access, for example during a tutorial at a conference, it is still possible to install the Modelica Standard Library.

```bash
sudo apt install omlibrary
```

This installs cached versions of the Modelica Standard library to the system directory.
These libraries will be automatically installed by the package manager in the user's .openmodelica directory as soon as any OpenModelica tool tries to load any system library for the first time, e.g. when starting OMEdit.

### C++ runtime

The C++ runtime is an alternative to the default C runtime.
To install the C++ runtime run this command:

```bash
sudo apt install libomccpp
```

</div>

### Older Releases

Older releases are stored for some stable Debian/Ubuntu versions along with the libraries that existed at the time of the release.
You can find the releases at <https://build.openmodelica.org/omc/builds/linux/releases>.

Starting with OpenModelica 1.9.4 you can use apt to download the packages using a deb-line such as the one below (replace 1.25.5 with the release you want); make sure all existing OpenModelica packages have been uninstalled (so you do not end up with mismatching versions of dependencies).
Older release directories do not contain the Contents files that apt-file uses, so the line tells apt not to download them:

```bash
echo "deb [arch=$(dpkg --print-architecture) target-=Contents-deb,Contents-deb-legacy signed-by=/usr/share/keyrings/openmodelica-keyring.gpg] \
  https://build.openmodelica.org/omc/builds/linux/releases/1.25.5/ \
  $(cat /etc/os-release | grep "\(UBUNTU\|DEBIAN\|VERSION\)_CODENAME" | sort | cut -d= -f 2 | head -1) \
  release" | sudo tee /etc/apt/sources.list.d/openmodelica.list
sudo apt-get update
sudo apt-get install omc
```

## RPM packages

<img src="/images/rpm-package.png" alt="RPM" width="80" height="80" />

To add the OpenModelica yum/dnf repository to your system, choose your OS below and run the command(s):

CPU architecture <select label="CPU architecture" id="rpm-arch-select" onChange="selectedRpmArch()"></select>
OS <select id="rpm-codename-select" onChange="selectedRpmCodename()"></select>
Release branch <select id="rpm-branch-select" onChange="selectedRpmBranch()">
</select>

<noscript id="el7-specifics">

```bash
yum install centos-release-scl-rh
yum install https://dl.fedoraproject.org/pub/epel/epel-release-latest-7.noarch.rpm
```

</noscript>
<noscript id="el8-specifics">

AlmaLinux 8:

```bash
dnf install epel-release
dnf config-manager --set-enabled powertools
```

RHEL 8 (see [#10292](https://github.com/OpenModelica/OpenModelica/issues/10292) for details; postgis30_12 might fail to install):

```bash
subscription-manager repos --enable codeready-builder-for-rhel-8-x86_64-rpms
dnf install postgis30_12
```

Then for both:

</noscript>
<noscript id="el9-specifics">

```bash
dnf install epel-release
dnf config-manager --set-enabled crb
```

</noscript>

<div id="el-specifics-container"></div>

<div class="highlight"><pre tabindex="0" class="chroma">
<code>dnf config-manager <span id="rpm-os-add-repo-command">ENTER-RPM-ADD-REPO-COMMAND-HERE</span>https://build.openmodelica.org/rpm/<span id="rpm-os">ENTER-RPM-OS-VERSION-HERE</span>/<span id="rpm-repo-file">omc.repo</span></code>
</pre></div>

Once the repository has been enabled in the OS, install OpenModelica:

<div class="highlight"><pre tabindex="0" class="chroma">
<code>dnf install <span id="rpm-branch">openmodelica-nightly</span></code>
</pre></div>

It is possible to install multiple version of OpenModelica (although this use-case has mostly been replaced by using docker).
You can then select which version /usr/bin/omc (and OMEdit, etc) should point to:

```bash
alternatives --config openmodelica
```

You can also use commands like `omc-{{< param current_version.release >}}` or `/opt/openmodelica-{{< param current_version.release >}}/bin/omc` directly if you want to try other OpenModelica versions.

To install libraries, see [above](#modelica-libraries).

## openmodelicaup

[openmodelicaup](https://github.com/OpenModelica/openmodelicaup) installs the Rust builds in your home directory, without root and without packages, and keeps them up to date: an update downloads only the files that changed.
It installs the nightly build, the pre-release, and the releases from 1.14 on as command-line tools.
Before it installs a build, it checks that the glibc and libstdc++ of your distribution are new enough, and it takes the command-line tools when only they can run.

| Build | Needs | For example |
| --- | --- | --- |
| nightly and pre-release, command-line tools (x86-64) | glibc 2.28 | RHEL and AlmaLinux 8 |
| nightly and pre-release, all tools (x86-64) | glibc 2.34 | RHEL and AlmaLinux 9, Ubuntu 22.04 |
| nightly and pre-release, command-line tools (ARM64) | glibc 2.35 | Ubuntu 22.04 |
| releases 1.14 to 1.20 | glibc 2.27 | Ubuntu 18.04 |
| releases 1.21 to 1.24 | glibc 2.29 | Ubuntu 20.04 |
| releases 1.25 to 1.27 | glibc 2.34 and the libstdc++ of GCC 12 | Ubuntu 22.04 |

The GUI clients also need the X11 and OpenGL libraries of your distribution.

To install openmodelicaup and the nightly build:

```bash
curl -fsSL https://github.com/OpenModelica/openmodelicaup/releases/latest/download/install.sh | sh -s -- update latest
```

The programs are in `~/.local/share/OpenModelica/bin`, and openmodelicaup prints the commands that add this directory to `PATH`.
`omc-latest` and `OMEdit-latest` start the nightly build, and `omc` and `OMEdit` the newest release that you installed, else the newest build.

```bash
openmodelicaup update            # the newest build of the version that omc starts
openmodelicaup channels          # the builds that you can install
openmodelicaup update 1.27       # the newest 1.27 release
openmodelicaup default latest    # omc and OMEdit start the nightly build
```

To update openmodelicaup itself, run `openmodelicaup self update`.
To simulate a model with the default code generator (`C`), install clang and make; to export an FMU, also install cmake.
In the nightly build, the code generators `cranelift`, `llvm` and `wasm-jit` need no C compiler, see [Code Generators and C Compilers](https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/introduction.html#code-generators-and-c-compilers) in the User's Guide.

## Source Code

If there are no packages for your distribution and the builds of openmodelicaup do not run on it, build OpenModelica from [source code](/developersresources/sourcecode).
