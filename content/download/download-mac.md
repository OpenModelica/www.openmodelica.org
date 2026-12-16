---
title: "Download Mac"
---

Pre-release
: * built from the maintenance branch of the next release, which gets bug fixes but no new features
  * latest pre-release **<span class="om-builds-version" data-dir="prerelease"></span>**: <span class="om-builds" data-platform="mac" data-dir="prerelease">[download](https://build.openmodelica.org/omc/builds/mac/binaries/)</span>

Nightly Build
: * built daily with the latest additions to the code base that pass the standard regression tests ([commit history](https://github.com/OpenModelica/OpenModelica/commits/{{< param "current_branch.nightly" >}}))
  * intended for testing, not for productive usage; please [report the bugs]({{< param "bugreporting" >}}) that you find
  * current nightly builds **<span class="om-builds-version" data-dir="latest">{{< param "current_version.nightly" >}}</span>**: <span class="om-builds" data-platform="mac" data-dir="latest">[download](https://build.openmodelica.org/omc/builds/mac/binaries/latest/)</span>

Both are built with the new Rust version of the OpenModelica compiler, which is not yet used in the official releases.
They are universal builds for macOS 13 (Ventura) or newer, which run on Apple Silicon and Intel Macs.
The disk image contains only OMEdit (no OMNotebook, OMShell or OMPlot); the omc command-line compiler is inside the application: `/Applications/OMEdit.app/Contents/MacOS/omc`.

## Installation

1. Open the .dmg file and drag OMEdit.app to the Applications folder.
2. The package is not signed.
   Thus macOS does not let you open it after a download (it tells you that the application is damaged or that Apple cannot verify it).
   To let it run, open the Terminal and remove the quarantine flag that macOS put on the downloaded application:

   ```bash
   xattr -dr com.apple.quarantine /Applications/OMEdit.app
   ```

   Do this again each time you install a new version.
3. To simulate with the default code generator (`C`), you need a C compiler.
   Install the Xcode command-line tools:

   ```bash
   xcode-select --install
   ```

   Alternatively, set *Tools > Options > Simulation > Target Language* to `wasm-jit`, or in the nightly build also to `cranelift` or `llvm`.
   These code generators need no C compiler.
   See [Code Generators and C Compilers](https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/introduction.html#code-generators-and-c-compilers) in the User's Guide.

<script src="/js/rust-builds.js"></script>
