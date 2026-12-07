---
title: "OpenModelica Connection Editor (OMEdit)"
aliases: ["/free-and-open-source-software/omconnectioneditoromedit", "/free-and-open-source-software/omedit", "/free-and-open-source-software/omeditintegration"]
---

**OMEdit**, the **OpenModelica Connection Editor**, is the graphical user interface of OpenModelica.
You create models in the diagram view from the components of the Modelica libraries, or write them in the text view.
OMEdit uses OMC through the scripting API to load, check and simulate the models.

With OMEdit you can:

- Browse libraries, and install them with the package manager.
- Draw connection diagrams and icons with the graphical annotations of the Modelica specification.
- Edit Modelica code with syntax highlighting and code completion.
- Simulate models, plot the results and show 3D animations.
- Debug models with the equation-based and the algorithmic debugger.
- Import and export FMUs, and create and simulate SSP models with OMSimulator.
- Convert libraries to new versions with conversion scripts.

[![OMEdit with the model Modelica.Mechanics.MultiBody.Examples.Elementary.ForceAndTorque in the diagram view](/images/tools/OMEdit_ForceAndTorque.png)](/images/tools/OMEdit_ForceAndTorque.png)

## OMNotebook and interactive simulation

OMEdit exports models with their connection diagrams to OMNotebook and imports them from OMNotebook.
Teachers can use this to give students notebooks with models that they can change and simulate.

With interactive simulation, the simulation responds in real time to changes of parameters and inputs.
OMEdit can run the simulation step by step or in real time with a scaling factor, and plots the selected variables while it runs.
It talks to the simulation through the OPC UA server of the simulation executable.
Interactive simulation is an experimental feature, see [Interactive Simulation](https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/omedit.html#interactive-simulation) in the User's Guide.

## Documentation

[OMEdit in the OpenModelica User's Guide](https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/omedit.html)
