---
title: Python Rendering Engine
summary: "OpenGL rendering pipeline school project"
tags: [Python, Computer Graphics, HCMUT, OpenGL]
year: "2026"

role: School group project
team: Belda Philippe, Lê Công Minh Khang
repo: https://github.com/beldaphilippe/hcmut_graphics_programming
image: ../../../assets/hcmut_cg/gui.png
imageAlt: GUI of the application
---

![](../../../assets/hcmut_cg/carbon.png)

A Python rendering pipeline using OpenGL. The GUI has been implemented with Tkinter.

## Overview
This project has been completed by a team of 2 students during my semester at HCMUT (Vietnam).
The final product provide a graphical interface composed of 2 panels: the left one display the OpenGL frame and the right one is an interactive user interface. Many options are provided to change the appearance of the scene, like wireframe, backface culling or normal coloring. 

An programmatical class (Scene) allow the user to create custom scenes by adding predefined objects or import new ones. For this purpose, 2 parsers have been implemented from scratch, targeting `.obj` and `.ply` files. 

Some scenes are already packaged in the project:
- atoms: from Hydrogen (1 proton) to Oganesson (118 protons)
- basic molecules: *H2O*, *CO2*
- basic shapes:   
  - 2D: triangle, rectangle, pentagon, regular hexagon, circle, ellipse, trapezoid, star, arrow
  - 3D: cube, sphere, cylinder, cone, truncated cone, tetrahedron, torus, prism, mathematical surface
- complex scenes: material display, TF2 scene, ...

We implemented several way to render the scene, with different shading methods: Phong, Phong-Blinn, Goureaud. By doing so, we had been able to add material support by parsing the constants (Kambient, Kdiffuse, Kspecular, Nspecular) from the imported files, or using the default materials provided by the application.

Here is a scene displaying all materials available by default, from left to right. Top row is rendered with the Phong algorithm, bottom row is rendered with Goureaud algorithm.
![](../../../assets/hcmut_cg/materials.png)

The assignement for this project had also a part asking to implement features allowing the user to generate ground truth datasets from virtual scenes. We implemented different rendering modes, and provided a tool to generate Coco datasets, with the corresponding JSON file. Such datasets are then to be used in computer vision or machine learning tasks.

Below is an example of a complex scene, rendered in the different modes provided.
|                                               |                                                 |
|:---------------------------------------------:|:-----------------------------------------------:|
| ![](../../../assets/hcmut_cg/castle_rgb.png)  | ![](../../../assets/hcmut_cg/castle_depth.png)  |
|                 normal scene                  |            depth buffer of the scene            |
| ![](../../../assets/hcmut_cg/castle_mask.png) | ![](../../../assets/hcmut_cg/castle_labels.png) |
|                 binary masks                  |             labelled bounding boxes             |



## Internal Implementation

### Software structure
![](../../../assets/hcmut_cg/software_structure.drawio.png)
### Scene selection
![](../../../assets/hcmut_cg/scene_select.drawio.png)
### Texture management
![](../../../assets/hcmut_cg/texture_management_diagram.png)


## AI Usage
Claude free version has been used to correct certain parts of the code. In no case AI
has been use to design the structure of our project nor took major part in the writing
of the code files. It has been used as a debugging/theoretical help tool rather than a
coding support.
