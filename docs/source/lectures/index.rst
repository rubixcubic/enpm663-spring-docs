====================================================
Lectures
====================================================

Overview
--------

The lectures in ENPM663 follow the layers of an agentic robot system. They
start with the course, the ARIAC 2025 factory and a ROS 2 refresher, then
build up the classical stack (architectures, knowledge representation,
behavior trees, perception, PDDL planning), replace the planner with an LLM
agent grounded by a VLM, and finish with motion, recovery, evaluation and the
physical AI frontier. Lectures are exposition: there are no in-class
exercises. The exercises on this site are take-home and are not graded.

Each lecture is an **animated slide deck** that opens in your web browser.
A deck is posted here when its lecture is given, and it is the lecture's
material: this site has no separate lecture notes. The left bar has one row
for each lecture, with its deck, its take-home exercises (with solutions)
and its self-check quiz. A grey word there is not posted yet.

.. tip::

   Each group project builds on the previous one, and the final demo
   integrates all four. Open a lecture's deck again when you start the
   group project that uses it.


Schedule
--------

A lecture with a link has its deck posted. Dates are in the
:ref:`course schedule <course-schedule>`. In a deck, the arrow keys move
between slides, and the H key lists the other keys.

.. list-table::
   :widths: 8 40 52
   :header-rows: 1
   :class: compact-table

   * - Lecture
     - Topic
     - Key Concepts
   * - `L1 <../_static/decks/L1_interactive.html>`__
     - Course Overview and ROS 2 Refresher
     - Physical AI and agents, the ARIAC 2025 EV battery factory and how
       ARIAC scores a run, QoS, executors, actions, TF2, diagnostic quiz
   * - L2
     - System Architectures for Agentic Robotics
     - Agentic physical AI in depth; tool calling and MCP; reactive,
       behavior-based and three-layer architectures; which layer runs an LLM
       agent and which runs a VLM; the course skills package; end-to-end VLA
       models
   * - L3
     - Knowledge Representation for Agentic Robotics
     - Frames, ontologies; a world model per layer and status that moves up
       (from 4D/RCS); one kit state in three views for a PDDL planner, an LLM agent and an executor
   * - L4
     - Behavior Trees for Task Execution
     - Sequence, selector, parallel, decorators; ticks and status;
       blackboards; ``py_trees_ros``
   * - L5
     - Sensing and Perception for Robotic Systems
     - Sensor choice and budget, lidar point clouds and defect detection,
       TF2 in a perception pipeline, inspection reports, precision and recall
   * - L6
     - Task-Level Planning with PDDL
     - Domains and problems, Fast Downward through the Unified Planning
       Framework, plan validity, the limits of PDDL (numbers)
   * - L7
     - Plan Execution Patterns with Behavior Trees
     - Plan-to-BT factory, retry and timeout, replanning triggers,
       ``BehaviorTree.CPP``
   * - L8
     - LLM Agents I: Agent Loops, Tool Use, and Structured Output
     - The orchestrator loop, plan-and-execute and ReAct, JSON schemas and
       validation, tool calling, context and cost
   * - L9
     - LLM Agents II: VLM Grounding and Agentic Replanning
     - VLM scene descriptions, embodied-reasoning models, closed-loop
       replanning, when PDDL is the better tool
   * - L10
     - Frames, Transforms, and Motion Planning
     - TF2 in depth, the pinhole camera model, MoveIt 2, sampling-based
       planners, parameterized grasps, inside the course skills package
   * - L11
     - Recovery, Robustness, and Failure Handling for Agentic Systems
     - Failure taxonomy, BT recovery structures, LLM and VLM output checks,
       the ARIAC 2025 challenges
   * - L12
     - Evaluation and Measurement Science for Agentic Systems
     - Plan, perception and execution metrics; controlled comparisons;
       the ARIAC 2025 scoring formula
   * - L13
     - The Physical AI Frontier: VLAs, Robot Foundation Models, and World
       Models
     - VLA models, two-system designs, world models and simulation, cost of
       learned policies, agentic manufacturing in industry


.. To post a lecture: copy its deck to _static/decks (conf.py then publishes
   the lecture's exercises, quiz and code pages), and add those three pages
   to the list below. A published page that is not listed gives a build
   warning.

.. toctree::
   :hidden:
   :maxdepth: 1
   :caption: Exercises, quizzes and code

   L1 exercises <lecture1/l1_exercises>
   L1 quiz <lecture1/l1_quiz>
   L1 code <lecture1/l1_code>
