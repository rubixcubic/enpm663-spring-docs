====================================================
Quiz
====================================================

.. important::

   **This quiz is not submitted and it is not graded.** It is a self-check,
   and the answers are published so you can use it that way.

   The graded quizzes are the **five in-class quizzes** listed in the
   :doc:`syllabus </syllabus/index>`. Those are closed-notes, given at the
   start of class, and they **use different questions from these**. Quiz 1,
   in Week 4, covers L1 to L3. Working through this page is good preparation
   for it. Memorizing the answers below is not.

This quiz covers Lecture 2: agentic physical AI, tool calling and MCP, the
classical robot architectures, the three-layer architecture and what passes
between its layers, the toy factory run, the tester malfunction traced layer
by layer, AI in the three layers, ARIAC 2025 as a three-layer system, VLA
models and GP1. Every question can be answered from the slides shown in
class. The "More detail" boxes of the lecture page are not tested.

.. note::

   **Instructions:**

   - Multiple choice questions have exactly one correct answer.
   - True or false questions ask whether the statement holds as stated in
     the lecture.
   - Short answer questions want two to four sentences, or the steps of a
     computation.
   - Click the dropdown after each question to reveal the answer.


----


Multiple Choice (Questions 1 to 9)
==================================

.. admonition:: Question 1
   :class: hint

   How does an MCP client find out which tools a server offers?

   A. It reads the server's Python source

   B. It sends a ``tools/list`` request

   C. It sends a ``tools/call`` request with no arguments

   D. The LLM tells it

.. dropdown:: Answer
   :class-container: sd-border-success

   **B**.

   MCP messages are JSON-RPC 2.0. A client finds the tools with
   ``tools/list`` and runs one with ``tools/call``. In the demo, the client's
   ``list_tools()`` printed the ten tools (7 skills and 3 readings) and one line per argument.


.. admonition:: Question 2
   :class: hint

   In the MCP demo, the client calls ``robot2_place_in_slot`` with
   ``{"agv": 4, "slot": 1}``. What comes back?

   A. ``is_error`` ``False``, with ``"code": "PRECONDITION_FAILED"``, because
      robot 2 holds nothing

   B. ``is_error`` ``True``: the server's own argument check refuses AGV 4,
      and the tool never runs

   C. An exception in the client

   D. ``is_error`` ``False``, with ``"code": "SUCCESS"``

.. dropdown:: Answer
   :class-container: sd-border-success

   **B**.

   MCP wrote the schema of ``agv`` from the type hint ``Literal[1, 2, 3]``,
   so 4 fails the argument check ("Input should be 1, 2 or 3"). The tool
   never ran, so the skill gave no result code, and ``is_error`` was
   ``True``. The call to ``robot2_move_home`` is the other case: the tool
   ran, returned ``SUCCESS``, and ``is_error`` was ``False``.


.. admonition:: Question 3
   :class: hint

   In the three-layer architecture, what does the **executive** do?

   A. It plans over a long horizon: which kit to build and which cells to use

   B. It runs the plan step by step: it calls skills, watches their results,
   and retries or reports failure

   C. It sends joint commands to the robot's motors

   D. It trains the policy that maps camera images to actions

.. dropdown:: Answer
   :class-container: sd-border-success

   **B**.

   The executive sits between the other two layers. It chooses which skill
   runs next for the current situation and reacts when a skill reports
   failure. **A** is the deliberative layer and **C** is the reactive layer.
   In this course the executive is a behavior tree (GP1).


.. admonition:: Question 4
   :class: hint

   In Brooks's subsumption architecture, how does a higher layer take over a
   lower layer's role?

   A. It shuts the lower layer down until the higher layer is done

   B. It sends the lower layer a new plan

   C. It suppresses the lower layer's inputs and inhibits its outputs, while
   the lower layer keeps running

   D. It rewrites the lower layer's world model

.. dropdown:: Answer
   :class-container: sd-border-success

   **C**.

   The layers of behaviors run in parallel, and the lower layers keep running.
   In the four-architectures figure, each circle marked S is a point where a
   higher level replaces the signal on the line below it. **A** is wrong
   because the lower layers never stop. **B** and **D** describe things
   subsumption does not have: a plan and a central world model.


.. admonition:: Question 5
   :class: hint

   Which claim does the lecture give to Brooks's **1986** paper, rather than
   to his 1991 paper "Intelligence without representation"?

   A. A robot can work with no explicit world model

   B. Not all sensors need to feed a central representation

   C. A robot needs a deliberative layer above its behaviors

   D. Behaviors should be learned from demonstrations

.. dropdown:: Answer
   :class-container: sd-border-success

   **B**.

   The 1986 paper says: "Not all sensors need to feed into a central
   representation" (p. 17). The stronger claim, **A**, that a robot can work
   with no explicit world model, comes later, in the 1991 paper.


.. admonition:: Question 6
   :class: hint

   In the three-layer run, tester 1 starts to malfunction at 20 s. Which
   layer is **the first to see** the malfunction, and when?

   A. The deliberative layer, at 20 s

   B. The reactive layer, at 28 s

   C. The executive, at 36.0 s, when its 10 readings at tester 1 show
   ``MALFUNCTIONING``

   D. The executive, at 75.3 s

.. dropdown:: Answer
   :class-container: sd-border-success

   **C**.

   The tester (reactive layer) reports from 20 s. The
   executive sees the status after averaging 10 readings at tester 1,
   36 − 20 = 16 s after the start. The gap comes from the toy, which reads a
   tester only when it uses it. 75.3 s (**D**) is the first status check after
   the tester works again.


.. admonition:: Question 7
   :class: hint

   At 41 s the executive reports to the planner. What does the report hold?

   A. The 10 readings of −1 V from tester 1

   B. Two facts: cell 3 reads 3.60 V, and tester 1 is down

   C. The two failed grasps

   D. Nothing: the executive handles everything itself

.. dropdown:: Answer
   :class-container: sd-border-success

   **B**.

   The error is handled where it is seen, and only the status moves up. The
   −1 V readings stay in the executive (**A**). The grasp failures (**C**)
   come later, at 79.3 s and 83.3 s, and no report of them goes to the
   planner because the third attempt succeeds.


.. admonition:: Question 8
   :class: hint

   Compared with the course stack, what does a **two-system VLA** such as
   Helix lack?

   A. A model that reasons about the scene

   B. A fast control policy

   C. A layer between the slow model and the fast policy that checks each
   step

   D. A camera

.. dropdown:: Answer
   :class-container: sd-border-success

   **C**.

   Helix has a slow 7B-parameter VLM at 7 to 9 Hz (**A**) and a fast
   80M-parameter policy at 200 Hz (**B**). The policy acts on the slow
   model's output directly, so nothing between them checks each step. In the
   course stack, the behavior tree checks every result.


.. admonition:: Question 9
   :class: hint

   How does your team move an AGV to shipping in GP1?

   A. With the course skills package's AGV skill

   B. With ARIAC's own AGV move action, called from the behavior tree

   C. With MoveIt 2

   D. The AGV moves on its own when the tray holds four cells

.. dropdown:: Answer
   :class-container: sd-border-success

   **B**.

   The skills cover the robot arms. Your team moves the AGVs with ARIAC's
   AGV move action (``/agvN/move``). In the course drawing, an arrow goes from
   the executive straight down to ARIAC, past the skills.


----


True or False (Questions 10 to 17)
==================================

.. admonition:: Question 10
   :class: hint

   With the ``mcp`` package 2.3.0, the server class is imported with
   ``from mcp.server.fastmcp import FastMCP``.

.. dropdown:: Answer
   :class-container: sd-border-success

   **False.**

   In ``mcp`` 2.x the class that 1.x tutorials call ``FastMCP`` is
   ``MCPServer``, imported from ``mcp.server.mcpserver``. In 2.3.0 the 1.x
   import raises ``ModuleNotFoundError``, with a message that says
   "FastMCP was renamed to MCPServer".


.. admonition:: Question 11
   :class: hint

   MCP wrote the ``agv`` argument of ``robot2_place_in_slot`` as an integer
   ``enum`` of 1, 2 and 3. The Gemini declarations of the same tool use the
   same ``enum``.

.. dropdown:: Answer
   :class-container: sd-border-success

   **False.**

   The Gemini declarations use ``minimum`` and ``maximum`` instead, because
   Gemini's ``parameters`` schema allows ``enum`` for strings only. The same
   tool can have two schemas, one written by MCP from the type hints and one
   written for Gemini, so check what each one says.


.. admonition:: Question 12
   :class: hint

   For GP4, the lecture recommends giving the LLM raw publish access to ROS
   topics through ros-mcp-server.

.. dropdown:: Answer
   :class-container: sd-border-success

   **False.**

   ros-mcp-server lets an LLM publish and subscribe to topics, call services
   and actions, and set parameters. Task-level tools behind the executor's guards are safer. Each team may
   choose whether to use MCP at all; the tool schemas are the same either
   way.


.. admonition:: Question 13
   :class: hint

   **True or false:** a course skill retries a failed grasp on its own before
   it reports a result.

.. dropdown:: Answer
   :class-container: sd-border-success

   **False.**

   A skill never retries a task on its own. It stops and returns a failure
   reason, and the behavior tree (the executive) decides what to do next. In
   the toy, ``pick_from_conveyor`` returns ``GRASP_FAILED`` and
   ``Executive.pick`` makes the next attempt.


.. admonition:: Question 14
   :class: hint

   **True or false:** in the ARIAC 2025 code, a malfunctioning voltage tester
   stops publishing, so a missing message is the way to detect it.

.. dropdown:: Answer
   :class-container: sd-border-success

   **False.**

   The challenge page says the tester stops publishing, but the code keeps
   publishing −1 V with the status ``MALFUNCTIONING``. Check the
   ``operation_status`` field of each message too.


.. admonition:: Question 15
   :class: hint

   **True or false:** in the class run, the three layers took longer than
   react only (107 s against 74 s) mostly because the planner sets aside
   cells that do not fit the kit.

.. dropdown:: Answer
   :class-container: sd-border-success

   **True.**

   Cells 2 and 5 were in range but did not fit, so the planner sent them to
   AGV 2 and tested six cells. One cell takes about 14 s (cell 1 is
   logged at 8.0 s and cell 2 at 22.0 s), so the two extra cells are about
   2 × 14 = 28 s of the 107 − 74 = 33 s. React only shipped the first four
   in-range cells, faster, and its kit was rejected at 14.60 V.


.. admonition:: Question 16
   :class: hint

   **True or false:** in the toy, the two grasp failures at 79.3 s and
   83.3 s reach the planner.

.. dropdown:: Answer
   :class-container: sd-border-success

   **False.**

   The executive retries and the third attempt succeeds, so nothing moves
   up. The lecture's table says it: for a grasp failure, nothing moves up
   unless all 3 attempts fail.


.. admonition:: Question 17
   :class: hint

   **True or false:** in GP1, a cell with no inspection report still reaches
   the robots, because every GP1 cell is free of defects.

.. dropdown:: Answer
   :class-container: sd-border-success

   **False.**

   Without a report, the inspection door stays closed, the cell drops into
   the inspection bin, and nothing reaches the robots. GP1 has no defect detection and runs on
   a trial with no defective cells, so your tree submits a report for every
   cell, and every report says passed.


----


Short Answer (Questions 18 to 20)
=================================

.. admonition:: Question 18
   :class: hint

   The course swaps the deliberative layer between GP3 and GP4 but keeps the
   same executive. Why?

.. dropdown:: Answer
   :class-container: sd-border-success

   **Sample answer.** Your behavior tree checks each skill result and stops
   cleanly on failure (GP1, Task 6), whatever planner sits above it. In GP3 it runs a PDDL
   plan and in GP4 the agent's decisions. Because the executive is the same,
   GP4 can compare the agent with the planner on identical trials (validity,
   plan length, cost and latency), which measures what the LLM adds.


.. admonition:: Question 19
   :class: hint

   The toy's planner has one cell on AGV 1, read at 3.55 V. The next cell
   reads 3.78 V (readings chosen for this question). The room for slot
   :math:`k` is :math:`0.15 - 0.05 + 0.05 \times (4 - k)` V. Where does the
   cell go? Show the steps. Where would it go if it read 3.38 V instead?

.. dropdown:: Answer
   :class-container: sd-border-success

   **3.78 V.**

   1. 3.78 V is inside 3.4 V to 3.8 V, so the planner checks the kit.
   2. The cell would fill slot 2: 3.55 + 3.78 = 7.33 V.
   3. Target for two cells: 2 × 3.6 = 7.20 V, so ``off`` is 0.13 V above.
   4. Room for slot 2: 0.10 + 0.05 × 2 = 0.20 V.
   5. 0.13 V is within 0.20 V, so the cell goes to **AGV 1**.

   **3.38 V.** It is outside 3.4 V to 3.8 V, so it goes to the **bin**. The
   planner does not check the kit for an out-of-range cell.


.. admonition:: Question 20
   :class: hint

   A factory asks why your team built a modular stack instead of training an
   end-to-end VLA. Give two tradeoffs from the lecture, and the one point on
   which the VLA is better.

.. dropdown:: Answer
   :class-container: sd-border-success

   **Sample answer.** Any two of these: a VLA needs robot demonstration data
   and GPUs to train or fine-tune, while the modular stack runs without
   training; a failure inside a learned policy is hard to trace, while a plan
   or an agent's tool calls can be read line by line; a VLA decision is hard
   to check against a rule, while the stack's decisions can be checked
   against one, such as the kit voltage window. The VLA is better on new
   tasks: it can handle tasks no one wrote skills for, and the stack is
   limited to the skills it has.
