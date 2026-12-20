====================================================
Lecture
====================================================

.. note::

   These notes follow the L2 slides shown in class, in the same order and
   with the same sections, so you can read them at home. A "More detail" box
   holds what the slides leave out. Every program output of the toy factory
   below comes from running ``toy_factory.py`` with Python 3.12.3 on
   2026-10-12. The agent run and the guard come from L8's recordings of
   2026-10-17, and the MCP outputs from the MCP demonstration recorded the
   same day. The scripts and how to run them are on the
   :doc:`code page <l2_code>`.


.. _l2-recap:

Recap
-----

From L1
~~~~~~~

- The course builds the **decision layer** of a factory robot system.
- ARIAC 2025 Task 1 is inspection and kit building. Every step is a ROS 2
  topic, service or action.
- With the wrong QoS or executor, a node receives nothing or misses updates.

The Diagnostic Quiz
~~~~~~~~~~~~~~~~~~~

The class results are on ELMS-Canvas: the topics most of you missed, and
where to read about them.


.. _l2-agentic:

Agentic Physical AI in Depth
----------------------------

You know the two definitions from L1: NVIDIA's physical AI, which perceives,
reasons and performs or orchestrates, and an agent, which runs a loop around
a language model. This section builds on both. First, what makes a system
agentic, and the two kinds of physical AI system. Then what an agent needs
around its model: tools, the state of the factory on every call, and guards.

What Makes a System Agentic
~~~~~~~~~~~~~~~~~~~~~~~~~~~

L1 defined an agent as a loop around a language model. Here is what each
step of the loop does, and who runs it.

1. **Observe:** read the state of the factory, such as the voltage testers
   and the AGV trays.
2. **Decide:** send the state to the model, which picks the next step.
3. **Act:** run the tool the model chose, which in this course is a robot
   skill.
4. **Check:** read the result of the skill, then go back to step 1 until a
   stop condition fires.

.. admonition:: Definition: orchestrator
   :class: note

   The model does step 2 only. The program that runs the loop, the
   **orchestrator**, does the other three and decides when to stop. It is
   ordinary Python that your team writes and tests (L8).

What Is Not an Agent
~~~~~~~~~~~~~~~~~~~~

Many programs touch a language model or a robot and are still not agents.
The test is who chooses the next step: code written in advance, or the model.

- **A fixed plan.** It runs the same steps whatever it observes. The
  plan-only run of the toy factory, later in this lecture, never checks a
  result.
- **One model call.** It returns text. Nothing acts on it and nothing checks
  it, so there is no loop.
- **A behavior tree with no model.** It observes, acts and checks, but its
  author wrote every choice in advance. No model picks the next step.

.. note::

   "Workflows are systems where LLMs and tools are orchestrated through
   predefined code paths. Agents, on the other hand, are systems where LLMs
   dynamically direct their own processes and tool usage."
   (`Anthropic, Building effective agents <https://www.anthropic.com/engineering/building-effective-agents>`_,
   December 19, 2024. It is also a required reading of this lecture.)

One Agent Run on the Factory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Here is the loop on the ARIAC factory. The goal is: "Put one Li-Ion cell from
the conveyor into agv1 slot 1. Test its voltage on tester 1 first." The model
chose every call below.

.. list-table::
   :header-rows: 1
   :widths: 8 38 38 16
   :class: compact-table

   * - **Call**
     - **Tool the model chose**
     - **Result**
     - **Input tokens**
   * - 1
     - ``robot1_pick_from_conveyor()``
     - SUCCESS, robot 1 holds a cell
     - 1264
   * - 2
     - ``robot1_place_on_tester(1)``
     - SUCCESS, robot 1 holds nothing
     - 1535
   * - 3
     - ``robot2_pick_from_tester(1)``
     - SUCCESS, robot 2 holds a cell
     - 1788
   * - 4
     - ``robot2_place_in_slot(1, 1)``
     - SUCCESS, robot 2 holds nothing
     - 2045
   * - 5
     - text: "done"
     - The orchestrator checks the state, then stops
     - 2309

- Arguments are shown in order: the tester, or the AGV and the slot. Calls 1
  to 4 run the loop four times. In call 5 the model says "done"; the
  orchestrator checks in code that slot 1 is occupied and that the cell's
  voltage is from 3.4 V to 3.8 V, and only then stops.
- Recorded once, on 2026-10-17, with Gemini (``gemini-3.5-flash-lite``); a
  rerun gives different answers. Source:
  ``lecture8/outputs/listings/run1_calls.txt``. L8 shows the code and counts
  the cost.

Perform and Orchestrate
~~~~~~~~~~~~~~~~~~~~~~~

NVIDIA's definition of physical AI ends with two verbs: "perform or
orchestrate" (L1). They name two kinds of system, which put the learning in
different places.

.. list-table::
   :header-rows: 1
   :widths: 20 40 40
   :class: compact-table

   * -
     - **Perform**
     - **Orchestrate**
   * - Who produces the motion
     - A learned model, such as a vision-language-action (VLA) model, maps
       camera images and an instruction to robot actions
     - Classical skills (MoveIt 2) move the arm; an agent decides which skill
       runs next
   * - What is learned
     - The motion policy itself
     - The decisions, and the descriptions of what the cameras see
   * - What you can read afterwards
     - Hard to trace inside a learned policy
     - Each tool call and its arguments
   * - On the ARIAC step "put the cell in agv1 slot 1"
     - The model outputs the arm's motion
     - The agent calls the tool ``robot2_place_in_slot``

.. important::

   This course builds the orchestrate kind. It needs no policy training and
   no GPU (L1). The end-to-end alternative section, later in this lecture,
   looks at the perform kind, and L13 covers it in full.

What an Agent Needs Around a Model
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A language model takes messages and returns text. It moves no robot and keeps
nothing between calls. Three things around it make an agent.

.. list-table::
   :header-rows: 1
   :widths: 15 36 49
   :class: compact-table

   * - **Need**
     - **What it does**
     - **In the run above**
   * - Tools
     - They list the actions the model may ask for
     - Ten tools: the seven skill actions of the two robots, and three
       readings (testers, conveyor, one AGV)
   * - State on every call
     - The model keeps nothing, so the program sends the goal, the
       observation and the history each time
     - Call 1 sent 1 message (1264 input tokens); call 5 sent 9 messages
       (2309 input tokens)
   * - Guards
     - Code that checks a call before a robot moves
     - A pick from a tester that reads 0.00 V is refused (next section)

The model asks for a call. Your code checks it and runs it. In the
three-layer pattern later in this lecture, the agent is the deliberative
layer, and the checks run before a call reaches the layers below.

A Guard Refuses a Call
~~~~~~~~~~~~~~~~~~~~~~

Here the model asks for a pick from an empty tester. The guard in the
orchestrator refuses it, so no robot moves.

.. literalinclude:: ../lecture8/outputs/listings/run2.txt
   :language: text
   :caption: lecture8/outputs/listings/run2.txt

1. The model asks robot 2 to pick from tester 1. Scripted model: fixed
   replies. The calls ran against ARIAC, so the readings come from the
   simulation.
2. The orchestrator reads tester 1: 0.00 V. Below 0.5 V means no cell (a
   limit chosen in the skills tests), so the guard refuses the call. The
   refusal goes back to the model as a message.
3. The model repeats the call and tester 1 reads 0.04 V, still below 0.5 V.
   Two refused calls in a row reach the limit of 2 (chosen for this example),
   so the orchestrator stops.


.. _l2-tool-calling-mcp:

Tool Calling and MCP
--------------------

You know what an agent needs around its model. This section builds on the
first need, tools: how a model asks for a tool, and how your program runs
it. Then the Model Context Protocol (MCP) in full: a standard way to serve
the same tools to any agent application. A recorded demonstration runs an MCP
server with ten tools, seven skills and three readings, listed and called
from a client against ARIAC.

What a Tool Is
~~~~~~~~~~~~~~

The model knows a tool only by a name, a description and typed parameters.
This is one of the ten tools of the factory run, as the model sees it.

.. literalinclude:: ../lecture8/code/skill_tools.py
   :language: python
   :lines: 84-93
   :linenos:
   :caption: lecture8/code/skill_tools.py (excerpt)

1. Line 1, the **name**: what the model writes to ask for the tool.
2. Lines 2 to 7, the **description**: what the tool does, what it needs and
   what it returns. It is all the model knows about the tool, so it states the
   preconditions and the failure result.
3. Line 8, the **parameters**: ``_int(1, 3, ...)`` writes an integer from 1
   to 3 with a description, so ``agv`` is 1 to 3 and ``slot`` is 1 to 4.

How a Tool Call Runs
~~~~~~~~~~~~~~~~~~~~

The model never runs a tool. It returns a call, and your program decides
whether to run it. These are the steps for call 4 of the factory run.

1. The program sends the goal, the state, the history and the tool list to the
   model.
2. The model returns a **tool call**: the tool's name and its arguments as
   JSON.
3. The program checks the call. If the checks pass, it runs the skill.
4. The program sends the result back to the model as a message, and the loop
   goes on.

Call 4 of the recording (``lecture8/outputs/listings/run1_calls.txt``):

.. code-block:: text

     model:  robot2_place_in_slot({"agv": 1, "slot": 1})
     result: {"code": "SUCCESS", "holding": "NOTHING", "message": "done ...

Each model API has its own format for the call and the result. L8 shows
Gemini's fields, designs the tools and builds the checks.

MCP Against Your Own Tool List
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

So far the tool list sits in your orchestrator's code. MCP moves it into a
server that any agent application can ask. The tools themselves do not
change.

.. list-table::
   :header-rows: 1
   :widths: 17 41 42
   :class: compact-table

   * -
     - **Tool list in your orchestrator**
     - **Tool list on an MCP server**
   * - Where it is written
     - In your code, by hand, in the model API's format
     - In the server; MCP writes each input schema from the function's type
       hints
   * - How the client learns it
     - It already holds the list
     - It sends ``tools/list``
   * - How a call is sent
     - The orchestrator calls the function in its own code
     - The client sends ``tools/call`` to the server
   * - Who can use the tools
     - That orchestrator
     - Any agent framework with an MCP client
   * - Example schema for ``tester`` 1 to 2
     - Gemini declaration with ``minimum`` and ``maximum``
     - An integer ``enum`` of 1 and 2

.. important::

   The tool schemas are the same either way. MCP changes only how the
   orchestrator lists the tools and sends the calls.

MCP: Hosts, Clients and Servers
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. admonition:: Definition: Model Context Protocol (MCP)
   :class: note

   The **Model Context Protocol (MCP)** is an open protocol between agent
   applications and the servers that provide tools.

.. figure:: /_static/images/l2/mcp_client_server.svg
   :alt: A dashed blue frame, tag 1, holds an orange LLM block, a blue Orchestrator block and, below them, a blue MCP client block, tag 2. Arrows labeled tools/list and tools/call go right from the client to an MCP server frame, tag 3, and an arrow labeled results comes back. The server holds three blocks: 10 tools: robot1_..., robot2_..., read_...; Resources; and Prompts. An arrow goes from the tools block to a green block, tag 4, labeled Skill actions, ARIAC topics.
   :width: 90%
   :align: center

   An MCP host, client and server, and the skill actions and ARIAC topics
   behind the tools.

The tags, with the definitions quoted from the
`MCP architecture overview <https://modelcontextprotocol.io/docs/learn/architecture>`_
(spec version 2026-07-28):

1. **MCP host:** "The AI application that coordinates and manages one or
   multiple MCP clients".
2. **MCP client:** keeps a connection to one server.
3. **MCP server:** "A program that provides context to MCP clients".
4. The skill actions and ARIAC topics behind the tools.

What a Server Offers
~~~~~~~~~~~~~~~~~~~~

A server can offer three kinds of things, and a client talks to it in JSON
messages. The figure shows all three; the course's server fills in tools
only.

Three core primitives a server can expose:

- **Tools:** "Executable functions that AI applications can invoke to perform
  actions".
- **Resources:** "Data sources that provide contextual information to AI
  applications".
- **Prompts:** "Reusable templates that help structure interactions with
  language models".

Messages:

- MCP messages are **JSON-RPC 2.0** messages (a standard format for a request
  and its response in JSON). A client finds the tools with ``tools/list`` and
  runs one with ``tools/call``.
- Two transports: **stdio**, for a local server started as a process, and
  **Streamable HTTP**, for a remote one.
- Write the robot tools once as an MCP server, and any agent framework with
  an MCP client can use them.

Demonstration: A Server for the Skill Tools
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. literalinclude:: code/skills_mcp_server.py
   :language: python
   :lines: 14-25
   :linenos:
   :caption: lecture2/code/skills_mcp_server.py (excerpt)

- The loop serves each of the ten tools: name and description from
  ``DECLARATIONS``, function from ``SkillTools``. MCP writes each input schema
  from the type hints.
- The server uses the Python ``mcp`` package 2.3.0, in the lecture's virtual
  environment. ``MCPServer`` is the class that 1.x tutorials call
  ``FastMCP``. In 2.3.0, ``mcp/server/fastmcp.py`` holds only a message:
  its docstring says "``FastMCP`` is now
  ``mcp.server.mcpserver.MCPServer``", and importing it raises
  ``ModuleNotFoundError``.
- ``sim_session.py`` and ``skill_tools.py`` stay in ``lecture8/code``. The
  script adds that folder to ``sys.path``.

.. dropdown:: More detail: A client that calls three tools

   .. literalinclude:: code/skills_mcp_client.py
      :language: python
      :lines: 29-38
      :caption: lecture2/code/skills_mcp_client.py (excerpt)

   - ``client`` is connected to ``skills_mcp_server.py``, which the client
     started as a process; they talk over stdio. Before this loop, the client
     lists the tools: each one's name, and one line per argument.
   - ``CALLS`` holds three calls. No LLM is involved: the client makes the calls
     a model would ask for.


Output: The Tool List
~~~~~~~~~~~~~~~~~~~~~

.. literalinclude:: outputs/listings/mcp_tools.txt
   :language: text

The MCP client against ARIAC, recorded once, on 2026-10-17. No model runs.

Output: Three Calls
~~~~~~~~~~~~~~~~~~~

.. literalinclude:: outputs/listings/mcp_calls.txt
   :language: text

The same recording as the tool list.

Reading the Tool List and the Calls
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

1. The server lists the ten tools. A tool with arguments shows one line per
   argument.
2. MCP wrote each schema from the type hints: ``Literal[1, 2]`` became an
   integer ``enum``. The Gemini declarations use ``minimum`` and ``maximum``
   instead, because Gemini's ``parameters`` schema allows ``enum`` for strings
   only.
3. ``read_testers`` returns both testers: 0.024 V and −0.005 V, both
   ``OPERATIONAL``. Both are below 0.5 V, so both are empty.
4. ``robot2_move_home`` ran and parked robot 2: ``SUCCESS``, holding
   ``NOTHING``. The tool ran, so ``is_error`` is ``False``.
5. AGV 4 fails the server's own argument check ("Input should be 1, 2 or
   3"), so the tool never ran and ``is_error`` is ``True``.

How the Course Uses MCP
~~~~~~~~~~~~~~~~~~~~~~~

An MCP server can also give a model raw access to ROS. The course uses
task-level tools instead, and lets each team choose whether to use MCP.

`ros-mcp-server <https://github.com/robotmcp/ros-mcp-server>`_ connects to a
robot through rosbridge. It lets an LLM publish and subscribe to topics, call
services and actions, and set parameters.

For GP4:

- Task-level tools behind the executor's guards are safer than raw publish
  access to ROS topics.
- Each team chooses whether to use MCP. The tool schemas are the same either
  way; MCP changes only how the orchestrator lists the tools and sends the
  calls (``tools/list``, ``tools/call``).


.. _l2-classical:

Classical Robot Architectures
-----------------------------

.. admonition:: Definition: architecture
   :class: note

   A robot's **architecture** says how its software is split into parts, and
   how the parts pass decisions and data to each other.

There are four classic answers. They differ in how much each one does
**planning** (thinking ahead about goals) before it acts, and how much
**reacting** (answering a sensor reading right away).


Sense-Plan-Act and Reactive
~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. admonition:: Definition: sense-plan-act (deliberative)
   :class: note

   In a **sense-plan-act** architecture the robot senses, builds a **world
   model** (its own record of what the world looks like), plans, then acts.

- **Strength:** it can reason about goals.
- **Weakness:** planning takes time, and the world can change before the plan
  runs.
- **ARIAC example:** planning the order in which to pick cells for a kit.

.. admonition:: Definition: reactive architecture
   :class: note

   In a **reactive** architecture, sensor readings map straight to actions,
   with no world model.

- **Strength:** fast response.
- **Weakness:** no long-range goals.
- **ARIAC example:** closing the gripper when the cell is between the
  fingers.


Behavior-Based Control and Subsumption
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. admonition:: Definition: subsumption architecture (Brooks, 1986)
   :class: note

   In the **subsumption** architecture, layers of simple behaviors run in
   parallel. A higher layer takes over a lower layer's role by
   **suppressing** its inputs and **inhibiting** its outputs. The lower
   layers keep running.

- The 1986 paper says: "Not all sensors need to feed into a central
  representation" (p. 17).
- Brooks's stronger claim, that a robot can work with no explicit world model,
  comes later, in "Intelligence without representation" (1991).

**Its limit.** Complex tasks are hard to express as layers of
behaviors. There is no place to write "build a kit whose total voltage is in
range".


The Three-Layer Architecture (Gat, 1998)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. admonition:: Definition: three-layer architecture
   :class: note

   A **three-layer architecture** has three parts:

   - a **deliberative** layer that plans;
   - a **reactive** layer that controls;
   - an **executive** in the middle that chooses which skill runs next for
     the current situation, and reacts when a skill reports failure.

   Gat calls the three layers the **deliberator**, the **sequencer** and the
   **controller**.

.. list-table::
   :header-rows: 1
   :widths: 16 44 40
   :class: compact-table

   * - **Layer**
     - **What it decides**
     - **In this course**
   * - Deliberative
     - What to do over a long horizon: which kit to build, which cells to use
     - A PDDL planner (GP3; PDDL is a planning language, covered in L6), then
       the LLM agent (GP4)
   * - Executive
     - Runs the plan step by step: calls skills, watches results, retries or
       reports failure
     - A behavior tree (GP1, L4, L7)
   * - Reactive
     - Fast control close to the hardware
     - Joint trajectory controllers, grippers, MoveIt 2 inside the skills

Each layer runs at its own rate: the reactive layer fastest, the deliberative
layer slowest.

.. admonition:: Definition: skill
   :class: note

   A **skill** is one robot capability that the executive can call, such as
   picking a cell from the conveyor. In this course each skill is a ROS 2
   action from the course skills package. It reports success, or a failure
   reason, in its result.

.. important::

   The stack you build in this course follows this pattern.


The Four Architectures Side by Side
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. figure:: /_static/images/l2/four_architectures.svg
   :alt: Four panels side by side, each standing on a gray bar labeled World. Panel 1: Sense, Model, Plan, Act in a loop: the world feeds Sense, Sense feeds Model, Model feeds Plan, Plan feeds Act, and Act changes the world. Panel 2: Sense feeds a Rule that acts on the world directly; a dashed empty box reads no model, no plan. Panel 3: three behavior boxes, Level 0, Level 1 and Level 2, all fed by the sensors; the output of Level 1 and of Level 2 each enters a circle marked S on the output line of Level 0, which drives the world. Panel 4: three stacked boxes, Deliberative, Executive and Reactive, with arrows going down on the left and up on the right, and the Reactive box connected to the world.
   :width: 100%
   :align: center

   1: sense-plan-act. 2: reactive. 3: subsumption; at each S, a higher level
   replaces the signal on the line below it where that line enters the next
   stage, here the actuators (Brooks calls this suppression).
   4: three-layer. Blue: deliberation. Amber: the executive. Green: reaction.
   Gray: the world and sensing.

Panel 1 puts a model and a plan between every reading and every action.
Panel 2 puts nothing there. Panels 3 and 4 do both.


.. _l2-three-layer:

The Three-Layer Architecture
----------------------------

This section covers what passes between the layers, with one example from
the toy factory run.


What Passes Between the Layers
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Goals and status.**

- **Goals and plans go down.** The deliberative layer sends a decision; the
  executive sends skill goals.
- **Status, results and failures come up.** A skill reports success or a
  failure reason; the executive reports when a step cannot finish.

**The interface at each boundary.**

- Executive to reactive: a ROS 2 action (a skill goal and its result).
- Inside the executive: blackboard keys (L4).
- Deliberative to executive: a plan, or an agent's decision checked against a
  JSON schema (L8).

.. note::

   L3 covers the world model each layer needs.


One Example from the Toy Factory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. figure:: /_static/images/l2/goals_status.svg
   :alt: Three stacked boxes: Deliberative (slowest) on top, Executive in the middle, Reactive (fastest) below, and World at the bottom. Arrows on the left go down and carry goals: test the next cell at tester 1; pick and place in tester 1 (skills); joint commands (controllers). Arrows on the right go up and carry status: joint states and sensor data; GRASP_FAILED and tester 1 at -1 V, MALFUNCTIONING, in red; and cell 3 at 3.60 V with tester 1 down, in red.
   :width: 75%
   :align: center

   The labels are messages from the toy factory run later in this lecture
   (``lecture2/outputs/three_layers.txt``). Red: a failure report on its way
   up.

Read the figure from the bottom up on the right side. The reactive layer
passes up what it measures: joint states and sensor data. The executive hears
two failures from below: a skill result ``GRASP_FAILED`` and a tester that
reads −1 V with the status ``MALFUNCTIONING``. What the executive sends to
the planner is shorter: cell 3 reads 3.60 V, and tester 1 is down. The
−1 V readings stay in the executive.


.. _l2-toy-factory:

A Toy Factory, Three Ways
-------------------------

In class this section is a **live demonstration**: one short Task 1 run under
three architectures, with a voltage tester malfunction switched on. The
program is plain Python with no ROS: ``lecture2/code/toy_factory.py``. Try it
at home (not graded); the :doc:`code page <l2_code>` says how.


What the Toy Keeps from ARIAC, and What It Makes Up
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. warning::

   The toy has no simulator or ROS and runs one robot action at a time.
   Only the rules below come from ARIAC 2025 (source, branch
   ``ariac2025``).

**Kept from ARIAC.**

- Li-Ion cells: 3.6 V nominal, plus or minus 0.2 V per cell, plus or minus
  0.15 V per kit of four (``CellTypes.msg``).
- Cell voltages spread with a standard deviation of 0.1 V
  (``cell_feed_plugin.hpp``).
- Two testers. Each reading has noise with a standard deviation of 0.05 V
  (``voltage_tester/model.sdf``). A new reading comes every 0.1 s. An empty
  tester reads about 0 V.
- A malfunctioning tester keeps publishing: −1 V with the status
  ``MALFUNCTIONING`` (``voltage_tester_plugin.cpp``). ARIAC's challenge page
  says a malfunctioning tester stops publishing; the toy follows the code.
  **Check the status field too.**

**Chosen for this example.** 10 cells; step times of 3 s to 10 s; each pick
fails with probability 0.2; tester 1 malfunctions from 20 s for 45 s (45 s is
the duration in ARIAC's example configuration); seed 1.

.. admonition:: Definition: seed
   :class: note

   A **seed** is the number that starts a random number generator. The same
   seed gives the same "random" cell voltages, reading noise and grasp
   failures, so every run with seed 1 repeats exactly.


Architecture 3: The Executive Retries and Moves the Cell
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Executive.pick: retry a failed grasp.**

.. literalinclude:: code/toy_factory.py
   :language: python
   :lines: 238-245
   :caption: lecture2/code/toy_factory.py (excerpt)

The pick skill, ``pick_from_conveyor``, tries once and returns ``SUCCESS`` or
a failure reason. It never retries. The executive decides to try again, up to
``1 + retries`` attempts (3 by default).

**Executive.test_cell (excerpt): after 10 readings at tester n.**

.. literalinclude:: code/toy_factory.py
   :language: python
   :lines: 256-262
   :caption: lecture2/code/toy_factory.py (excerpt)

The comments mark the idea: the executive **sees** the malfunction and
**handles** it in the same place, by moving the cell to the other tester and
averaging again.


Architecture 3: The Planner Chooses the Cells for the Kit
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Planner.destination.**

.. literalinclude:: code/toy_factory.py
   :language: python
   :lines: 219-229
   :caption: lecture2/code/toy_factory.py (excerpt)

- ``k`` is the kit slot this cell would fill (1 to 4).
- ``off`` is how far the kit so far, plus this cell, sits from
  :math:`k \times 3.6` V.
- ``room`` is :math:`0.15 - 0.05` V, plus 0.05 V for each slot still empty.
  ``MARGIN`` (0.05 V) and ``SLACK`` (0.05 V) are chosen for this example. So
  the room is 0.25 V for slot 1, 0.20 V for slot 2, 0.15 V for slot 3 and
  0.10 V for slot 4.
- A cell that is in range but does not fit goes to a spare tray (AGV 2, then
  AGV 3) for a later kit. **This is a simplification of the toy. GP1 recycles
  instead:** :doc:`GP1 Task 4 </assignments/gp1>` says "Before placing a cell
  inside that range, check that the four-cell total can still land in
  14.25 V to 14.55 V. If it cannot, recycle the cell."


.. _l2-toy-result:

Only the Three Layers Finish the Kit
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Running the script with no options runs all three architectures on seed 1:

.. literalinclude:: outputs/summary.txt
   :language: text
   :caption: lecture2/outputs/summary.txt

The first line lists the true voltage of each of the 10 cells, in the order
they arrive. The kits:

1. **Plan only** ships cells 1, 2, 4 and 6:
   3.73 + 3.74 + 3.52 + 3.60 = 14.59 V, which is 0.04 V above 14.55 V. It
   recycled cells 3 and 5, which were in range.
2. **React only** ships cells 1 to 4: 3.73 + 3.74 + 3.61 + 3.52 = 14.60 V,
   which is 0.05 V above 14.55 V.
3. **Three layers** ships cells 1, 3, 4 and 6:
   3.73 + 3.61 + 3.52 + 3.60 = 14.46 V, inside the window. It takes 107 s,
   against 74 s for react only, mostly because it tests six cells:
   cells 2 and 5 do not fit and are set aside. One cell takes about 14 s
   (``three_layers.txt`` logs cell 1 at 8.0 s and cell 2 at 22.0 s), so the
   two extra cells are about 2 × 14 = 28 s of the 107 − 74 = 33 s.


Three Layers, Step by Step
~~~~~~~~~~~~~~~~~~~~~~~~~~

.. literalinclude:: outputs/three_layers.txt
   :language: text
   :caption: lecture2/outputs/three_layers.txt

The planner's choices for the first three cells. The room for slot
:math:`k` is :math:`0.15 - 0.05 + 0.05 \times (4 - k)` V.

1. **Cell 1, 3.72 V.** 3.72 − 3.60 = 0.12 V. The room for slot 1 is 0.25 V,
   so AGV 1.
2. **Cell 2, 3.72 V.** 3.72 + 3.72 − 7.20 = 0.24 V. The room for slot 2 is
   0.20 V, so AGV 2 (a spare for a later kit).
3. **Cell 3, 3.60 V.** 3.72 + 3.60 − 7.20 = 0.12 V, within 0.20 V, so AGV 1.

Exercise 1 on the :doc:`exercises page <l2_exercises>` finishes the kit with
cells 4 to 6.


.. dropdown:: More detail: Architecture 1 and 2, the code

   **Architecture 1: Plan Only**

   .. literalinclude:: code/toy_factory.py
      :language: python
      :lines: 161-171
      :caption: lecture2/code/toy_factory.py (excerpt)

   - The plan is made once, at :math:`t = 0`: testers 1, 2, 1, 2, and so on.
   - Its only branch is in ``sort_cell``: a reading inside 3.4 V to 3.8 V goes
     to AGV 1, any other reading to the recycling bin.
   - The code never checks a skill result or a tester status.

   **Architecture 2: React Only**

   .. literalinclude:: code/toy_factory.py
      :language: python
      :lines: 175-191
      :caption: lecture2/code/toy_factory.py (excerpt)

   Each pass of the loop looks at what the sensors show now. It checks both
   testers against rules 2 and 3, then checks rule 4, so several rules can fire
   in one pass:

   1. Rule 1: four cells on AGV 1's tray, so ship.
   2. Rule 2: a tester holds a cell and reads −1 V with ``MALFUNCTIONING``, and
      the other tester is free, so move the cell there.
   3. Rule 3: a tester holds a cell and works, so sort the cell on that one
      reading.
   4. Rule 4 (below the excerpt): a cell is waiting and a tester is free and
      working, so pick the cell into it. A failed pick just fires the rule again.

   It acts on one reading, with no average and no record of the tray.


.. dropdown:: More detail: Plan only and react only, step by step

   Each trace line gives the toy's clock, then what happened. A line such as
   ``cell 1: tester 1 reads 3.72 V -> AGV 1`` means: the average of the readings
   of cell 1 at tester 1 was 3.72 V, and the cell went to AGV 1.

   .. literalinclude:: outputs/plan_only.txt
      :language: text
      :caption: lecture2/outputs/plan_only.txt

   - Cells 3 and 5 reach tester 1 while it malfunctions. The plan reads −1.00 V
     as a voltage, finds it out of range, and recycles two good cells.
   - ``no cell``: a pick failed. The next step still reads the tester, which is
     empty (about 0 V).

   .. literalinclude:: outputs/react_only.txt
      :language: text
      :caption: lecture2/outputs/react_only.txt

   - At 20.5 s rule 2 moves cell 2 away from the malfunctioning tester 1:
     reaction handles the malfunction well.
   - Then it puts the first four in-range cells on the tray, because it keeps no
     record of the tray.
   - Each of its readings is one reading, not an average of 10, so it carries
     the full 0.05 V noise. Cell 2, whose true voltage is 3.74 V, reads 3.78 V
     here.


.. dropdown:: More detail: The same run with 1000 seeds

   One run could be luck. ``--sweep 1000`` runs each architecture on seeds 1 to
   1000 and counts how each run ended.

   .. literalinclude:: outputs/sweep.txt
      :language: text
      :caption: lecture2/outputs/sweep.txt

   The same sweep with the malfunction switched off:

   .. literalinclude:: outputs/sweep_off.txt
      :language: text
      :caption: lecture2/outputs/sweep_off.txt

   - **Columns:** kits accepted; kits rejected for the kit total, for a cell out
     of range, or for fewer than four cells; clean stops; in-range cells
     recycled, all runs together.
   - **Plan only and react only** accept 600 to 613 kits, with or without the
     malfunction: nobody chooses the cells. A rate from 1000 runs wanders by
     about :math:`\sqrt{0.61 \times 0.39 / 1000} \approx 0.015` by chance alone
     (15 kits in 1000), so these counts do not differ beyond chance.
   - **The malfunction shows in plan only's recycled cells:** 1570 with it, 28
     without.
   - **Three layers** accepts 919 kits. It has 70 clean stops: a grasp failed
     three times in 36 runs, and the 10 cells ran out in 34. Its other 11
     failures (7 + 4) come from reading noise: an average of 10 readings still
     wanders by about :math:`0.05 / \sqrt{10} \approx 0.016` V.

   .. admonition:: Definition: clean stop
      :class: note

      A system **stops cleanly** when it cannot finish a task and stops on
      purpose, with a reason, instead of going on with bad data. In the toy the
      three-layer run ends with ``stopped cleanly:`` and the failure that moved
      up.


.. dropdown:: More detail: Take-home exercises on plan only

   These two take-home exercises used to be on the
   :doc:`exercises page <l2_exercises>`. They need the plan only trace, the
   plan only code and the 1000-seed sweep above, which are not in the slides,
   so they sit here. They are not graded.

   **Exercise A. Move the Malfunction to Tester 2**

      **Goal**

      Predict how a fixed plan behaves when the other tester malfunctions, then
      check whether one good run means the architecture works.

      .. raw:: html

         <hr>

      **Part A. Predict the plan only trace**

      You will run ``python3 toy_factory.py --arch "plan only" --tester 2``.
      Tester 2 now malfunctions from 20 s to 65 s, and tester 1 works all the
      time. Use the step times on the :doc:`code page <l2_code>` (pick 4 s,
      place 3 s, 10 readings 1 s, tray 6 s, bin 4 s) and the class trace
      ``outputs/plan_only.txt``.

      1. The plan still sends cells to testers 1, 2, 1, 2, and so on. At what
         time is each of the first five tests logged, and which tests fall
         inside 20 s to 65 s at tester 2?
      2. Which cells go to the bin as a result?
      3. The grasp failures come from their own random number generator, one
         draw per pick. Which picks fail, and where do the two ``no cell`` lines
         appear?
      4. Which four cells end on AGV 1? Using their true voltages from
         ``outputs/summary.txt``, is the kit accepted?

      .. raw:: html

         <hr>

      **Part B. Run it**

      5. Run the command and compare with your prediction.
      6. Then run ``python3 toy_factory.py --sweep 1000 --tester 2`` and
         compare the plan only row with ``outputs/sweep.txt``. Does plan only
         work when tester 2 malfunctions?

      .. dropdown:: Solution
         :color: success

         **Question 1.** Each test logs after a pick (4 s), a place (3 s) and
         10 readings (1 s): 8 s after the step starts.

         1. Cell 1 at tester 1: 0 + 8 = 8.0 s. Tray: 8 + 6 = 14 s.
         2. Cell 2 at tester 2: 14 + 8 = 22.0 s. Its readings run from 21 s to
            22 s: inside the malfunction.
         3. Cell 2 reads −1.00 V and goes to the bin: 22 + 4 = 26 s.
         4. Cell 3 at tester 1: 26 + 8 = 34.0 s. Tray: 34 + 6 = 40 s.
         5. Cell 4 at tester 2: 40 + 8 = 48.0 s, inside the malfunction. Bin:
            48 + 4 = 52 s.
         6. Cell 5 at tester 1: 52 + 8 = 60.0 s. Tray: 60 + 6 = 66 s.

         **Question 2.** Cells 2 and 4. Both are good cells (3.74 V and 3.52 V).

         **Question 3.** The grasp generator gives one number per pick, in the
         same order whatever the testers do, so the picks fail as in class: the
         6th and 7th picks fail and the 8th succeeds. So the ``no cell`` lines come at
         66 + 8 = 74.0 s (tester 2, which works again after 65 s) and, after a
         4 s move to the bin, at 78 + 8 = 86.0 s (tester 1). The 8th pick brings
         cell 6 to tester 2, logged at 90 + 8 = 98.0 s.

         **Question 4.** Cells 1, 3, 5 and 6:
         3.73 + 3.61 + 3.49 + 3.60 = 14.43 V, inside 14.25 V to 14.55 V. The kit
         is accepted, and it ships at 98 + 6 + 10 = 114 s.

         **Question 5.** The run gives:

         .. code-block:: text

               8.0 s  cell 1: tester 1 reads  3.72 V -> AGV 1
              22.0 s  cell 2: tester 2 reads -1.00 V -> bin
              34.0 s  cell 3: tester 1 reads  3.59 V -> AGV 1
              48.0 s  cell 4: tester 2 reads -1.00 V -> bin
              60.0 s  cell 5: tester 1 reads  3.48 V -> AGV 1
              74.0 s  no cell: tester 2 reads -0.03 V -> bin
              86.0 s  no cell: tester 1 reads -0.02 V -> bin
              98.0 s  cell 6: tester 2 reads  3.57 V -> AGV 1
             114.0 s  kit accepted: total 14.43 V

         **Question 6.** The sweep gives:

         .. code-block:: text

            seeds 1 to 1000, malfunction on
                          accepted    total bad cell    short  stopped  binned
            plan only          582      387       12       19        0    1554
            react only         609      346       45        0        0     177
            three layers       919        4        6        0       71      42

         Plan only accepts 582 kits, against 600 with tester 1. The difference
         is 18 kits, close to one chance-wander (15 kits in 1000, from the
         lecture), so it is not a clear change. It still recycles 1554 good cells. Seed 1
         was a lucky run: plan only did not choose cells 1, 3, 5 and 6, it got
         them. One run is one sample.

   .. raw:: html

      <hr>

   **Exercise B. Give Plan Only a Status Check**

      **Goal**

      Add one executive behavior to the fixed plan, and see what it fixes and
      what it does not.

      .. raw:: html

         <hr>

      **The change**

      In ``plan_only``, replace the line that ignores the status:

      .. code-block:: python

         # old
                 v, _ = average(f, n)         # status not checked
                 sort_cell(f, n, v)

         # new
                 v, s = average(f, n)
                 if s == MALFUNCTIONING:      # new rule: check the status
                     f.tester_to_tester(n, 3 - n)
                     n = 3 - n
                     v, s = average(f, n)
                 sort_cell(f, n, v)

      The plan now does what the three-layer executive does at a malfunction:
      it moves the cell to the other tester and reads again. It still has no
      planner.

      .. raw:: html

         <hr>

      **Part A. Predict seed 1**

      1. Run ``python3 toy_factory.py --arch "plan only"`` in your head. What
         happens to cell 3? (The move is not logged: only ``sort_cell`` writes a
         line.)
      2. Which four cells end on AGV 1, and is the kit accepted? At what time
         does the run end?

      .. raw:: html

         <hr>

      **Part B. Predict the sweep**

      3. Before running ``python3 toy_factory.py --sweep 1000``, predict the
         plan only row: about how many in-range cells are recycled now, and about
         how many kits are accepted? Use ``outputs/sweep.txt`` and
         ``outputs/sweep_off.txt``.
      4. Run both commands and compare.
      5. Which layer did you add to plan only, and what does the result say
         about the missing one?

      .. dropdown:: Solution
         :color: success

         **Question 1.** Cell 3 reaches tester 1 during the malfunction, as in
         class. Its 10 readings end at 36.0 s with ``MALFUNCTIONING``. The new
         rule moves it to tester 2 (4 s) and reads again (1 s), so it is logged
         at 36 + 4 + 1 = 41.0 s at tester 2, at 3.60 V, the same reading the
         three-layer run got.

         **Question 2.** Cell 3 is no longer recycled, and the next pick
         succeeds, so cells 1, 2, 3 and 4 fill the tray. Their true total is
         3.73 + 3.74 + 3.61 + 3.52 = 14.60 V: **rejected**, the same kit as react
         only. Timing: cell 3 to the tray ends at 41 + 6 = 47 s; cell 4 is logged
         at 47 + 8 = 55.0 s (tester 2); tray and ship take 55 + 6 + 10 = 71 s.

         .. code-block:: text

               8.0 s  cell 1: tester 1 reads  3.72 V -> AGV 1
              22.0 s  cell 2: tester 2 reads  3.72 V -> AGV 1
              41.0 s  cell 3: tester 2 reads  3.60 V -> AGV 1
              55.0 s  cell 4: tester 2 reads  3.49 V -> AGV 1
              71.0 s  kit rejected: total 14.60 V is outside 14.25 to 14.55 V

         **Question 3.** The recycled count should drop from 1570 to near the 28
         of the no-malfunction sweep, because the status check removes the −1 V
         readings. The accepted count should stay near 600 to 613, because still
         nobody chooses the cells.

         **Question 4.**

         .. code-block:: text

            seeds 1 to 1000, malfunction on
                          accepted    total bad cell    short  stopped  binned
            plan only          615      371       13        1        0      30
            react only         612      343       45        0        0     177
            three layers       919        4        7        0       70      43

         Recycled cells: 30. Accepted: 615, 15 more than 600, which is about one
         chance-wander (15 kits in 1000): no clear change. The other two rows
         are unchanged, because the change touched only ``plan_only``.

         **Question 5.** You added an executive behavior: the failure is seen
         and handled where it is seen. It stops the loss of good cells. It does
         not choose a kit: the kit is still whatever four cells come first, so
         about 4 kits in 10 are rejected. Choosing the cells is the
         deliberative layer's job.


.. _l2-malfunction-story:

One Tester Malfunction, Layer by Layer
--------------------------------------

This is the three-layer run from the demonstration, one step at a time.
Tester 1 malfunctions from 20 s to 65 s (20 + 45).

Steps 1 to 3: The Tester Reports, the Executive Sees
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

1. **20 s, reactive layer.** Tester 1 starts to malfunction. It publishes
   −1 V with the status ``MALFUNCTIONING`` every 0.1 s.
2. **28 s, deliberative layer.** No report has reached the planner, so its rule
   (alternate the testers) assigns cell 3 to tester 1. Cell 2 used tester 2.
3. **36.0 s, executive.** The executive averages 10 readings at tester 1 and
   sees ``MALFUNCTIONING``. This is the first layer to see the failure,
   36 − 20 = 16 s after it started.

.. important::

   The 16 s gap comes from the toy: it reads a tester only when it uses it.
   ARIAC's challenge page asks teams to watch the tester topics. In GP1, a
   leaf of your behavior tree does this reading: it reads
   ``/voltage_tester_1/voltage`` and checks the ``operation_status`` field of
   each message.

The 28 s is not in the trace. Cell 2 is logged at 22.0 s, and its move to the
tray takes 6 s, so the planner's next choice comes at 22 + 6 = 28 s.


Steps 4 to 6: Handling and Reporting
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

4. **36 s to 41 s, executive.** It handles the failure without the planner:
   it calls a skill to move cell 3 to tester 2 (4 s) and reads again (1 s).
   At 41.0 s, tester 2 reads 3.60 V.
5. **41 s, executive to planner.** The report holds two facts: cell 3 reads
   3.60 V, and tester 1 is down. The −1 V readings stay in the executive.
6. **After 41 s, deliberative layer.** The planner marks tester 1 down in its
   world model and stops choosing it: cells 4 and 5 go to tester 2 (logged at
   55.1 s and 69.2 s).

.. important::

   This is a rule from 4D/RCS, NIST's reference model for robot control,
   which L3 covers: **an error is handled where it is seen, and only the
   status moves up.**


Steps 7 and 8: Recovery, and a Summary Table
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7. **65 s to 75.3 s.** Tester 1 works again at 65 s. Before each new cell,
   the planner asks for the status of the testers it marked down. The first
   check after 65 s comes at 75.3 s.
8. **79.3 s to 91.3 s.** Two grasps fail and the executive retries; no
   report goes to the planner. Cell 6 is tested at tester 1 (logged at
   91.3 s).

.. list-table::
   :header-rows: 1
   :widths: 18 24 28 30
   :class: compact-table

   * - **Event**
     - **Who sees it**
     - **Who handles it**
     - **What moves up**
   * - Malfunction
     - Executive, reading the tester
     - Executive: moves the cell
     - "tester 1 down"
   * - Grasp failure
     - Skill: ``GRASP_FAILED``
     - Executive: up to 3 attempts
     - Nothing, unless all 3 fail
   * - Recovery
     - Planner: asks for the status before each cell
     - Planner: uses tester 1 again
     - "tester 1 OPERATIONAL"

.. note::

   In the grasp failure row, the skill sees the failure and reports it. It
   does not retry: it stops and returns a failure reason, and the executive
   (your behavior tree) decides what to do next.


.. dropdown:: More detail: Three Layers in Nav2 and MoveIt

   This section looks at Nav2 (ROS 2 navigation) and MoveIt (motion planning),
   quoted from their documentation. The layer names are
   ours: the documentation uses its own words.


Nav2: A Behavior Tree Calls the Servers
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The Nav2 documentation says:

   "For this project, we use BehaviorTree CPP V4 as the behavior tree
   library. We create node plugins which can be constructed into a tree,
   inside the BT Navigator."

   "When the behavior tree ticks the corresponding BT node, it will call the
   action server to process its task."

.. list-table::
   :header-rows: 1
   :widths: 18 82
   :class: compact-table

   * - **Our layer**
     - **Nav2**
   * - Deliberative
     - The client application that sends a navigation goal (Nav2 offers the
       ``NavigateToPose`` action for it)
   * - Executive
     - The BT Navigator: a BehaviorTree.CPP tree
   * - Reactive
     - The planner, controller and behavior servers, each an action server

.. important::

   Nav2's **planner server** computes a path, so in our terms it is a skill
   below the executive, despite its name.

Sources (Nav2 documentation, Jazzy):
`Behavior Trees <https://docs.nav2.org/jazzy/getting_started/navigation_concepts/behavior_trees/>`__,
`Navigation Servers <https://docs.nav2.org/jazzy/getting_started/navigation_concepts/navigation_servers/>`__,
`Behavior-Tree Navigator <https://docs.nav2.org/jazzy/configuration_and_development/configuration_guide/core_servers/configuring_bt_navigator/>`__.


MoveIt: A Motion Layer
~~~~~~~~~~~~~~~~~~~~~~

The MoveIt documentation says that the ``move_group`` node "serves as an
integrator: pulling all the individual components together to provide a set
of ROS actions and services for users to use." It "talks to the controllers
on the robot using the FollowJointTrajectoryAction interface"; that server "is
not provided by move_group itself." And "the result coming out of move_group
is a trajectory and not just a path."

- In the course stack, MoveIt 2 sits inside the skills package. A skill asks
  it for a trajectory, and the ``follow_joint_trajectory`` action of the
  robot's joint trajectory controller in ARIAC runs it (ARIAC API page).
- Your planner and your executive decide which cell to pick next and what to
  do when a grasp fails.

Sources (MoveIt documentation, Rolling version):
`The move_group node <https://moveit.picknik.ai/main/doc/concepts/move_group.html>`__,
`Motion Planning <https://moveit.picknik.ai/main/doc/concepts/motion_planning.html>`__.


.. _l2-where-ai:

AI in the Three Layers
----------------------

An LLM agent goes in the deliberative layer, and a vision-language model
(VLM) goes in perception.

Two AI Components and Their Places
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**LLM agent: deliberative layer (GP4).**

- It decides the next step from the world state and calls skills as tools.
- It can respond to situations a fixed planning model does not describe, such
  as the ARIAC challenges.

**VLM: perception (GP4, final demo).**

.. admonition:: Definition: VLM
   :class: note

   A **vision-language model (VLM)** takes an image and text and answers in
   text. In this course it describes what a camera sees, as text or a checked
   record the agent can use.

In the final demo, a hosted **embodied-reasoning model** (a model built to
reason about physical scenes) judges cell defects from camera images, and
your team compares it with its GP2 lidar detector.

**Stays classical.** Motion planning and grasping (MoveIt 2 in the skills
package), the controllers, the behavior-tree executive, and the ARIAC factory
services.


Why the Executive Stays Classical
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

- Your behavior tree checks each skill result and stops cleanly on failure
  (GP1, Task 6), whatever planner sits above it.
- In GP3 the tree runs a PDDL plan; in GP4 the same tree runs the agent's
  decisions.
- Because the executive is the same, GP4 can compare the agent with the
  planner on identical trials: validity, plan length, cost and latency.


In class: Assign Each Task 1 Step to a Layer
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

In class we fill in this table together on the board.

.. list-table::
   :header-rows: 1
   :widths: 34 33 33
   :class: compact-table

   * - **Task 1 step**
     - **Which layer decides?**
     - **Would an LLM add anything?**
   * - Feed a cell type
     -
     -
   * - Inspect a cell
     -
     -
   * - Pick from the conveyor
     -
     -
   * - Test the voltage
     -
     -
   * - Place on the tray or recycle
     -
     -
   * - Ship the kit
     -
     -

**Hint:** think about which steps change when a high-priority order arrives.


.. _l2-ariac:

ARIAC 2025 as a Three-Layer System
----------------------------------

This section says who provides each layer (ARIAC, the course, or your team)
and shows the course stack as one drawing.

Who Provides Each Layer
~~~~~~~~~~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1
   :widths: 16 16 68
   :class: compact-table

   * - **Layer**
     - **Provided by**
     - **What it is**
   * - Deliberative
     - Your team
     - The GP3 PDDL planner, replaced in GP4 by an LLM agent that calls the
       same skills as tools
   * - Executive
     - Your team
     - The GP1 behavior tree: it calls the skills and the ARIAC services in
       order
   * - Skills
     - The course
     - The skills package: Python ROS 2 actions on MoveIt 2, such as picking a
       cell or placing it in a tray slot
   * - Reactive
     - ARIAC
     - Each robot's joint trajectory and gripper actions, the AGV move
       actions, the conveyor and feed services, the sensors, the submission
       services
   * - Perception
     - Your team
     - Lidar point clouds for cell defects (GP2); cameras later, for the VLM
       (GP4) and the top shell (final demo)

The vacuum tools on assembly robot 2 use grasp and release services instead of
a gripper action.


The Course Stack in One Drawing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. figure:: /_static/images/l2/ariac_three_layers.svg
   :alt: The course stack drawn as boxes. Top, in blue: Deliberative (your team), GP3 PDDL planner, and in GP4 an LLM agent. Below it, in amber: Executive (your team), the GP1 behavior tree in py_trees_ros. Below that, in green: Skills (the course), pick and place as ROS 2 actions on MoveIt 2. At the bottom, in green: Reactive (ARIAC), the controllers, grippers, conveyor, testers, AGVs and sensors. Arrows go down on the left and up on the right between the layers. A separate arrow goes from the executive straight down to ARIAC, past the skills, labeled /agvN/move and ARIAC services. On the left, a purple Perception box (your team: GP2 lidar defects, GP4 VLM on camera images) receives sensor data from ARIAC and sends its results to the executive and to the deliberative layer.
   :width: 90%
   :align: center

   Left arrows: goals down. Right arrows: status up. The executive calls the
   skills for the arms, and calls ARIAC directly to move the AGVs and to use
   the factory services.


What the Course Skills Package Does
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

- Each skill is a ROS 2 action: it reports success, or a failure reason in its
  result.
- **A skill never retries a task on its own.** It stops and returns a failure
  reason, and your behavior tree decides what to do next. Recovery stays your
  team's job (L7, L11), so failures and the ARIAC challenges reach your code.
- A skill can be cancelled while it runs, the way the L1 action demonstration
  was.
- Your team moves the AGVs with ARIAC's own AGV move action
  (``/agvN/move``, for example ``/agv1/move``). The skills cover the robot
  arms.

.. important::

   The skills package is the boundary between the reactive layer you are
   given and the executive you build. L10 covers how the skills work.


.. _l2-vla:

The End-to-End Alternative
--------------------------

This section is a survey only, with no policy training and no hands-on VLA
work (more in L13).

What a VLA Model Is
~~~~~~~~~~~~~~~~~~~

.. admonition:: Definition: vision-language-action (VLA) model
   :class: note

   A **VLA model** maps camera images and a language instruction straight to
   robot actions, with no separate planner or skills. It is one learned model
   from camera to action.

Examples: `OpenVLA <https://openvla.github.io/>`__ (an open 7B-parameter
model), Physical Intelligence's `pi-0 <https://arxiv.org/abs/2410.24164>`__,
Google DeepMind's `Gemini Robotics
<https://deepmind.google/models/gemini-robotics/>`__, Figure's `Helix
<https://www.figure.ai/news/helix>`__. ("7B" means 7 billion parameters, the
numbers a model learns in training; "80M" below means 80 million.)

**Two kinds.**

- **Single models:** OpenVLA and pi-0.
- **Two-system designs:** a slower model reasons about the scene and the task
  above a fast control policy.

  - Helix runs a 7B-parameter VLM at 7 to 9 Hz above an 80M-parameter policy
    at 200 Hz (Figure's Helix page).
  - Gemini Robotics pairs an embodied-reasoning model that plans with a VLA
    model that acts.


A Two-System VLA Next to the Three Layers
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. figure:: /_static/images/l2/vla_vs_stack.svg
   :alt: Two columns. Column 1, a two-system VLA: a blue box, slow model, a VLM with 7B parameters at 7 to 9 Hz; below it a dashed empty amber box reading no executive; below that a green box, fast policy with 80M parameters at 200 Hz; then the robot. The arrow from the slow model goes straight to the fast policy, past the empty box. Column 2, the course stack: a blue box with the PDDL planner (GP3) and the LLM agent (GP4); an amber box, the behavior tree (GP1), which checks every result; a green box with the skills, MoveIt 2 and the controllers; then the robot.
   :width: 90%
   :align: center

   1: Helix, a two-system VLA; numbers from Figure's Helix page. 2: this
   course.
   Same colors as the earlier drawings: blue, deliberative; amber, executive;
   green, reactive.

.. important::

   Helix has the deliberative and reactive roles, and its policy acts on the
   slow model's output directly: nothing between them checks each step. Not every two-system design works this way:
   in Gemini Robotics 1.5, the reasoning model "gives Gemini Robotics 1.5
   natural language instructions for each step" and "estimates its success
   and progress" (Google DeepMind, 2025).


VLA and Modular Stack Compared
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1
   :widths: 20 38 42
   :class: compact-table

   * - **Question**
     - **End-to-end VLA**
     - **Modular stack (this course)**
   * - Data and compute
     - Needs robot demonstration data and GPUs to train or fine-tune
     - Runs without training; no GPU required
   * - Inspecting a failure
     - Hard to trace inside a learned policy
     - A plan or an agent's tool calls can be read line by line
   * - Auditing a decision
     - Hard to check against a rule
     - A decision can be checked against a rule, such as the kit voltage
       window
   * - New tasks
     - Can handle tasks no one wrote skills for
     - Limited to the skills it has

.. important::

   The course keeps the modular stack for the first three rows and gives up
   the fourth: new tasks need new skills.


.. dropdown:: More detail: Multi-Robot Coordination

   ARIAC 2025 has two inspection robots, two assembly robots, a gantry welder and
   three AGVs. They share one workspace and one set of orders.


Shared Space and What a Collision Costs
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**The tester area.** Inspection robot 1 places cells in the voltage testers;
inspection robot 2 takes them out. Both arms reach into the same area.

**The cost.**

- A robot collision costs 100 points for every 5 s in contact.
- A collision between two robots counts twice.
- Source: the ARIAC scoring page, and ``scoring_weights.yaml`` (branch
  ``ariac2025``) for the 100, which the docs say may change.

**Who prevents it.**

- The skills package keeps two robots out of a shared area at the same time.
- Deciding which robot goes first is your team's job.


The Shared Tester Area, to Scale
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. figure:: /_static/images/l2/tester_area.svg
   :alt: A top view of the ARIAC Task 1 inspection area, drawn to scale, x to the right and y up, with a 0.5 m scale bar. Tag 1: the inspection conveyor on the left, with an arrow showing cells moving to the right. Tag 2: the inspection door across the conveyor. Tag 3: inspection robot 1, a UR3e, below the end of the conveyor. Tags 4 and 5: voltage testers 1 and 2, one above the other (tester 1 higher), to the right of robot 1. Tag 6: inspection robot 2, a UR5e, to the right of the testers. Tag 7: the recycling bin below robot 2. Tag 8: AGVs 1 to 3 in a row above robot 2. A dashed circle around each robot shows its reach, 0.5 m and 0.85 m. The two circles overlap in a shaded yellow area that holds both testers.
   :width: 85%
   :align: center

   Top view, to scale, with :math:`x` to the right and :math:`y` up. The
   tags are listed below.

1. Inspection conveyor; the arrow shows where cells move.
2. Inspection door.
3. Inspection robot 1 (UR3e).
4. Voltage tester 1.
5. Voltage tester 2.
6. Inspection robot 2 (UR5e).
7. Recycling bin.
8. AGVs 1 to 3.

- **Dashed circles:** each arm's reach, 0.50 m and 0.85 m, drawn flat around
  its base. These are the reach values in Universal Robots' UR3e data sheet
  (500 mm) and UR5e data sheet (850 mm), read on 2026-10-18. ARIAC builds
  both arms from those models' kinematics in the ``ur_description`` package.
- **Shaded:** the area both arms reach. It holds both testers.
- Positions come from ``ariac.world`` and the robots' URDF files (Unified Robot
  Description Format: the ROS file format for a robot's geometry). The tester
  and bin outlines are schematic.


Central or Per-Robot Decision Makers
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. grid:: 1 1 2 2
   :gutter: 3

   .. grid-item-card:: Central
      :class-card: sd-border-secondary

      One decision maker plans for every robot.

      It sees every conflict, but it is one point of failure, and its plans
      grow with the number of robots.

   .. grid-item-card:: One per robot
      :class-card: sd-border-secondary

      Each robot decides for itself and negotiates for shared space.

      It scales, but the inspection robots must agree on the tester area, and
      a missed message can **deadlock** them (each one waits for the other, forever).

.. important::

   In GP4 and the final demo, an LLM agent controls several robots and must
   resolve these conflicts (L11).


.. _l2-gp1:

GP1 and Teams
-------------

GP1: Behavior Tree for One Kit is posted today (02/03), is due on 02/24, and
is worth 10% of the course grade. Teams form today. The full specification is
on the :doc:`GP1 page </assignments/gp1>`.

What GP1 Asks For
~~~~~~~~~~~~~~~~~

GP1's tree is built with ``py_trees_ros``: the Python behavior tree library,
``py_trees``, and its ROS 2 integration. A ``py_trees_ros`` behavior tree
that builds one kit:

1. Feed cells onto the inspection conveyor.
2. Submit an inspection report for every cell.
3. Read each cell's voltage at a tester; recycle cells outside the voltage
   range.
4. Place four acceptable cells on an AGV tray with the skills package.
5. Move the AGV to shipping and submit the kit.
6. Handle a skill that fails once (retry) and one that keeps failing (stop
   cleanly).

.. warning::

   GP1 has no defect detection and runs on a trial with no defective cells,
   so every report says passed. Without a report, the inspection door stays
   closed, the cell drops into the inspection bin, and nothing reaches the
   robots.


What You Get, What You Submit, and When
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Provided.**

- The course skills package.
- A starter ROS 2 package with a launch file for the trial.
- A starter ``py_trees_ros`` tree: one sequence for one cell.
- The ARIAC 2025 example team configuration.

**Deliverables.**

- A ROS 2 package with a launchable behavior tree.
- A 1 to 2 page write-up: the tree diagram and the reason for each composite
  choice.

**Timeline.**

.. list-table::
   :header-rows: 1
   :widths: 30 70
   :class: compact-table

   * - **Week**
     - **GP1 work**
   * - 2 (02/03)
     - Install packages, run the trial
   * - 3 (02/10)
     - Blackboard keys (L3)
   * - 4 (02/17)
     - L4: write the tree
   * - 5 (02/24)
     - GP1 due


Forming Your Team
~~~~~~~~~~~~~~~~~

**Rules.**

- Three students per team; two only with the instructor's approval; four or
  more not allowed.
- Submit your roster on Canvas, and set up one shared Git repository.
- Teams stay together for all four projects and the final demo. A change
  needs a written reason and the instructor's approval.

.. admonition:: Definition: team charter
   :class: note

   The **team charter** is a one-page agreement your team posts on ELMS
   before L3. It says:

   - who owns which part of the system, with a primary and a backup;
   - when the team meets, and how it uses Git;
   - what happens when a member stops responding;
   - how the team uses AI tools.


.. _l2-next-class:

Next Class
----------

**L3: Knowledge Representation for Agentic Robotics** (Wednesday,
February 10):

- Frames and an ontology for ARIAC cells, kits, modules and AGVs.
- A world model at each layer, and status that moves up (two ideas from
  4D/RCS).
- One kit written three ways: PDDL facts, a JSON record checked by a JSON
  schema, and text.

**Before next class:**

- Form your team, submit the roster, and post the team charter on ELMS.
- Get the starter package and the skills package running in the ARIAC trial.

**Try the toy factory at home** (optional, not graded):

.. code-block:: bash

   python3 toy_factory.py --arch "three layers" --retries 0
   python3 toy_factory.py --pick-fail 0.5 --duration 200
   python3 toy_factory.py --sweep 1000 --cells 6

The :doc:`code page <l2_code>` explains every option, and the
:doc:`exercises <l2_exercises>` change the simulator and ask you to predict
the result before you run it.
