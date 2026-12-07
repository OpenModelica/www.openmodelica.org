---
title: "Tools"
aliases: ["/openmodelicaworld/tools", "/free-and-open-source-software/modelica-development-tooling-mdt", "/free-and-open-source-software/modelica-modeling-language-modelicaml", "/free-and-open-source-software/modelicaml"]
---

## OpenModelica Open Source Tools

{{< svg-figure src="/images/omstructure.svg" class="wide" caption="Arrows denote data and control flow" >}}

## Main tools

### [OpenModelica Connection Editor (OMEdit)](/useresresources/tools/omedit)

{{< tool image="/images/ModelicaTools/omedit-logo.png" alt="OMEdit logo" >}}

* Graphical and textual editor for Modelica models.
* Simulation with 2D plotting, 3D visualization and interactive simulation.
* Equation-based and algorithmic debugger.
* FMU import and export, and an editor for SSP models.
* Installs libraries with the package manager and converts them with conversion scripts.
* Also runs in the web browser in the [OpenModelica Playground](https://playground.openmodelica.org/1.28/).

{{< /tool >}}

### [OpenModelica Compiler (OMC)](/useresresources/tools/omc)

{{< tool image="/images/logo-small.svg" alt="OpenModelica logo" >}}

* Compiles Modelica models to simulation executables and FMUs for FMI 2.0 and 3.0.
* Provides the scripting API to load, query, change and simulate Modelica code, which OMEdit, OMShell, OMNotebook and the scripting interfaces use.
* Runs from the command line, with `.mos` scripts, or as a server over TCP or ZeroMQ.

{{< /tool >}}

### [OpenModelica Simulator (OMSimulator)](/useresresources/tools/omsimulator)

{{< tool image="/images/logo-small.svg" alt="OpenModelica logo" >}}

* FMI- and SSP-based co-simulation environment for FMUs of FMI 2.0 and 3.0.
* Available as a stand-alone application, a C library, a Python package and the lightweight GUI OMSimulatorGui.
* Included in the OpenModelica installer; OMEdit edits and simulates SSP models with it.

{{< /tool >}}

## GUI clients

### [Interactive OpenModelica Shell (OMShell)](/useresresources/tools/omshell)

{{< tool image="/images/ModelicaTools/OMS.jpg" alt="omshell" link="/images/tools/OMShell_BouncingBall.png" >}}

* Interactive shell for OMC: evaluates commands and Modelica expressions, simulates and plots.
* Keeps a command history and completes command names.
* Also runs in the web browser in the [OpenModelica Playground](https://playground.openmodelica.org/1.28/).

{{< /tool >}}

### [OpenModelica Notebook (OMNotebook)](/useresresources/tools/omnotebook)

{{< tool image="/images/ModelicaTools/OMNotebook.jpg" alt="omnotebook" link="/images/tools/OMNotebook_HelloWorld.png" >}}

* A literate programming notebook for Modelica: text, models and simulations in one document.
* Shows plots and LaTeX formulas in the document, and exports it to PDF.
* Comes with the DrModelica and DrControl tutorials for teaching Modelica and control theory.
* Also runs in the web browser in the [OpenModelica Playground](https://playground.openmodelica.org/1.28/).

{{< /tool >}}

## Scripting

### [OpenModelica Python Interface (OMPython)](/useresresources/tools/ompython)

{{< tool image="/images/logo-small.svg" alt="OpenModelica logo" >}}

* Python interface to OMC: load, change, simulate and linearize Modelica models from Python.
* Runs design of experiments with parameter variations.
* Install it with `pip install OMPython`.

{{< /tool >}}

### [OpenModelica Julia Interface (OMJulia)](/useresresources/tools/omjulia)

{{< tool image="/images/logo-small.svg" alt="OpenModelica logo" >}}

* Julia interface to OMC: load, change, simulate and linearize Modelica models from Julia.
* Install it with `Pkg.add("OMJulia")`.

{{< /tool >}}

### [OpenModelica Matlab Interface (OMMatlab)](/useresresources/tools/ommatlab)

{{< tool image="/images/logo-small.svg" alt="OpenModelica logo" >}}

* MATLAB interface to OMC: load, change, simulate and linearize Modelica models from MATLAB.
* Install it from its GitHub repository.

{{< /tool >}}

### [OpenModelica Octave Interface (OMOctave)](/useresresources/tools/omoctave)

{{< tool image="/images/logo-small.svg" alt="OpenModelica logo" >}}

* GNU Octave interface to OMC, with the same functions as OMMatlab.
* Install it from its GitHub repository.

{{< /tool >}}

## Debugging

### [OpenModelica Debugger](https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/debugger.html)

{{< tool image="/images/omdebugger.png" alt="Equation-based debugger" >}}

* The equation-based debugger shows the symbolic transformations of each equation and maps run-time errors to the equations of the model.
* The algorithmic debugger steps through Modelica functions with breakpoints.
* Both are part of OMEdit.

{{< /tool >}}
