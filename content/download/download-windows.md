---
title: "Download Windows"
donate: true
---

Official Release
: * contains only validated new features
  * intended for productive usage
  * latest official release **{{< param "current_version.release" >}}** ([download](https://build.openmodelica.org/omc/builds/windows/releases/{{< windowsdownloadpath "release" >}})) ([commit history](https://github.com/OpenModelica/OpenModelica/commits/{{< param "current_branch.release" >}})) ([release notes](https://github.com/OpenModelica/OpenModelica/releases/tag/v{{< param "current_version.release" >}}))

Stable Development
: * dev.xx versions are released during development when the performance is sufficiently stable; they contain bug fixes and some new features that still need to be validated
  * dev.beta.xx versions are released in preparation to official releases for testing; no new features are added to beta versions, only bug fixes
  * latest stable release: **{{< param "current_version.stable" >}}** ([download](https://build.openmodelica.org/omc/builds/windows/releases/{{< windowsdownloadpath "stable" >}})) ([commit history](https://github.com/OpenModelica/OpenModelica/commits/{{< param "current_branch.stable" >}})) ([release notes](https://github.com/OpenModelica/OpenModelica/releases/tag/v{{< param "current_version.stable" >}}))

Nightly Build
: * built daily with the latest additions to the code base that pass the standard regression tests ([commit history](https://github.com/OpenModelica/OpenModelica/commits/{{< param "current_branch.nightly" >}}))
  * intended to make the latest developments and enhancements available for testers and developers, not for productive usage
  * features that are not subject to regression testing may get broken between one nightly build and the next
  * built with the new Rust version of the OpenModelica compiler, which is not yet used in the official releases
  * does not include a C compiler. The code generators `cranelift`, `llvm` and `wasm-jit` simulate without one: select one of them in OMEdit with *Tools > Options > Simulation > Target Language*. The default code generator, `C`, needs Visual Studio, MinGW or WSL, see [C Compilers on Windows](https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/introduction.html#c-compilers-on-windows) in the User's Guide.
  * current nightly builds **<span class="om-builds-version" data-dir="latest">{{< param "current_version.nightly" >}}</span>**: <span class="om-builds" data-platform="windows" data-dir="latest">[download](https://build.openmodelica.org/omc/builds/windows/latest/)</span>

[openmodelicaup](https://github.com/OpenModelica/openmodelicaup) installs the nightly build, the pre-release and the releases from 1.14 on without the installer and without administrator rights, and keeps them up to date: an update downloads only the files that changed.
In PowerShell, install openmodelicaup:

```powershell
irm https://github.com/OpenModelica/openmodelicaup/releases/latest/download/install.ps1 | iex
```

It installs in `%LOCALAPPDATA%\Programs\OpenModelica\bin` and prints the commands that add this directory to `PATH`.
Run them, then install the nightly build with `openmodelicaup update latest`, or only its command-line tools with `openmodelicaup update latest --cli`.
`omc-latest` and `OMEdit-latest` start the nightly build, and `omc` and `OMEdit` the newest release that you installed, else the newest build.
`openmodelicaup channels` lists the builds that you can install, and `openmodelicaup update` gets the newest build of the version that `omc` starts.
To update openmodelicaup itself, run `openmodelicaup self update`.

To install the newest nightly build every day, create a task in the Task Scheduler. In PowerShell:

```powershell
$exe = (Get-Command openmodelicaup).Source
$action = New-ScheduledTaskAction -Execute conhost.exe -Argument "--headless `"$exe`" update latest"
$trigger = New-ScheduledTaskTrigger -Daily -At 05:00Z
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -RunOnlyIfNetworkAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
Register-ScheduledTask -TaskName 'openmodelicaup nightly' -Action $action -Trigger $trigger -Settings $settings
```

The task runs at 05:00 UTC without a window. If the computer is off or asleep at that time, the task runs as soon as it can.
`Start-ScheduledTask 'openmodelicaup nightly'` runs it now, and `Unregister-ScheduledTask 'openmodelicaup nightly'` removes it.

Release notes for all releases are available on [GitHub](https://github.com/OpenModelica/OpenModelica/releases/).
An overview of the plan for future releases is available in the [roadmap]({{< param "roadmap" >}}).

OpenModelica includes SystemDynamics library with World modeling.
[Instructions for SystemDynamics World3 simulations](/images/docs/SystemDynamics-World3-Simulation-with-OpenModelica.pdf).

All previous OpenModelica releases are available in our [repository](https://build.openmodelica.org/omc/builds/windows/releases/).

<script src="/js/rust-builds.js"></script>
