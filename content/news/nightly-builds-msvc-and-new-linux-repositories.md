---
title: "Changes to the nightly builds, and openmodelicaup"
date: "2026-12-06T00:00:00+01:00"
conference_end_date: null
rss_ignore: false
tags: ["news"]
---

The nightly builds of OpenModelica are now built with the new Rust version of the OpenModelica compiler (2.0.0-dev).
On Windows and Linux, this changes how you install them.
The release and stable versions do not change.
The new tool openmodelicaup installs the nightly builds and the releases without an installer or packages, and keeps them up to date.

## Windows

The Windows nightly builds are now built with Microsoft Visual C++ (MSVC) instead of MinGW (MSYS2 UCRT64).
The installer does not include a C compiler anymore.
To simulate a model, install a C compiler first.
The default is Visual Studio or the Build Tools for Visual Studio, with the workload *Desktop development with C++*.
The section [C Compilers on Windows](https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/introduction.html#windows-c-compilers) of the User's Guide tells how to install it, and which other compilers you can use: MinGW from MSYS2 or llvm-mingw, or Linux in WSL.

Without a C compiler, you can simulate with the target wasm-jit: in OMEdit, select *wasm-jit* in *Tools > Options > Simulation > Target Language*.
Some models with external functions still need a C compiler.

Download the nightly builds from the [Windows download page](/download/download-windows/), or install them with [openmodelicaup](#openmodelicaup).

## Linux

The Linux nightly builds are now in new repositories: the APT suite `universal` and the RPM repository `rpm/universal`.
The old nightly repositories do not get new builds.
If you use the old repository, you do not get a newer omc.

The new packages are for amd64 and arm64.
On arm64, they have only the command-line tools.
The packages install into `/opt/openmodelica-2.0`.
`omc-2.0` and `OMEdit-2.0` start this version, and `omc` and `OMEdit` start the version that `update-alternatives --config openmodelica` selects.

### Debian and Ubuntu

The old repository is the component `nightly` of your distribution, for example `noble nightly`.
Its packages own `/usr/bin/omc` and the other tools, so the new packages cannot replace them.
Remove the old packages first, then change the repository to `universal main` and install the new packages:

```bash
sudo apt remove omc omsimulator omplot
sudo apt autoremove
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/openmodelica-keyring.gpg] \
  https://build.openmodelica.org/apt universal main" | sudo tee /etc/apt/sources.list.d/openmodelica.list
sudo apt update
sudo apt install openmodelica-nightly-gui
```

On arm64, install `openmodelica-nightly`.

If you installed the new packages before you removed the old ones, `omc` still starts the old version.
Remove the old packages and run `sudo update-alternatives --auto openmodelica`.

### Fedora, RHEL and AlmaLinux

The new nightly packages are for Fedora 44 and 45 and for RHEL and AlmaLinux 8, 9 and 10.
On RHEL and AlmaLinux 8, they have only the command-line tools.
On arm64, they are for Fedora 44 and 45 and for RHEL and AlmaLinux 10.

The old package `openmodelica-nightly` comes from `omc.repo` of your distribution, for example `rpm/el10/omc.repo`.
Remove it first, then add the new repository and install the new packages (on arm64 and on RHEL and AlmaLinux 8, `openmodelica-nightly`):

```bash
sudo dnf remove openmodelica-nightly
sudo dnf config-manager addrepo --from-repofile=https://build.openmodelica.org/rpm/universal/openmodelica-universal.repo
sudo dnf install openmodelica-nightly-gui
```

On RHEL and AlmaLinux, use `dnf config-manager --add-repo` instead of `dnf config-manager addrepo --from-repofile=`.

If you installed the new packages without removing the old one first, `omc` and `OMEdit` do not start.
To repair this, run `sudo alternatives --remove openmodelica /usr/bin/omc-nightly`.

See the [Linux download page](/download/download-linux/) for all the steps.

## openmodelicaup

[openmodelicaup](https://github.com/OpenModelica/openmodelicaup) installs OpenModelica in your home directory, without root or administrator rights, and keeps it up to date: an update downloads only the files that changed.
It installs the nightly build, the pre-release, and the releases from 1.14 on: on Windows the full releases, on Linux their command-line tools.
Several versions can be installed side by side: `omc-latest` starts the nightly build, `omc-1.27` the newest 1.27 release, and `omc` the newest release that you installed, or the version that `openmodelicaup default` selects.

On Linux, install openmodelicaup and the nightly build:

```bash
curl -fsSL https://github.com/OpenModelica/openmodelicaup/releases/latest/download/install.sh | sh -s -- update latest
```

On Windows, in PowerShell, install openmodelicaup, run the commands that it prints to add its directory to `PATH`, and install the nightly build:

```powershell
irm https://github.com/OpenModelica/openmodelicaup/releases/latest/download/install.ps1 | iex
openmodelicaup update latest
```

On Linux, openmodelicaup also prints the commands that add its directory to `PATH`.
Before it installs a build, it checks that the glibc and libstdc++ of your distribution are new enough: the command-line tools of the nightly build need glibc 2.28, such as RHEL and AlmaLinux 8, and all tools glibc 2.34, such as RHEL and AlmaLinux 9 and Ubuntu 22.04.
`openmodelicaup channels` lists the builds that you can install, `openmodelicaup update` gets the newest build of the version that `omc` starts, and `openmodelicaup self update` updates openmodelicaup.
