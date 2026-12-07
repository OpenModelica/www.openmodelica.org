---
title: "OpenModelica Python Interface (OMPython)"
aliases: ["/free-and-open-source-software/ompython"]
---

**OMPython** is the Python interface to OpenModelica.
It starts or connects to an OMC session over ZeroMQ and sends it scripting commands.
The class `ModelicaSystem` loads, builds and simulates a model, changes its parameters, inputs and simulation options, and linearizes it.
OMPython can also run design of experiments with parameter variations, and run compiled models without OpenModelica.

## Installation

OMPython is a separate Python package.
It needs an OpenModelica installation to compile models.

```sh
pip install OMPython
```

- [OMPython on PyPI](https://pypi.org/project/OMPython/)
- [OMPython on GitHub](https://github.com/OpenModelica/OMPython)

## Documentation

- [OMPython in the OpenModelica User's Guide](https://openmodelica.org/doc/OpenModelicaUsersGuide/latest/ompython.html)
