====================================================
Glossary
====================================================

This glossary covers the key terms of ENPM663, grouped by the lecture or
project that introduces them and sorted A to Z within each. Click a
lecture in the right panel to jump to its terms. A term that a later lecture
or project uses again is listed at the end of that section.

.. only:: html

   .. raw:: html

      <div id="glossary-search-wrap" style="margin: 1.2em 0 0.6em 0;">
        <input
          id="glossary-search"
          type="search"
          placeholder="Filter terms..."
          autocomplete="off"
          spellcheck="false"
          style="
            width: 100%;
            max-width: 480px;
            padding: 0.45em 0.75em;
            font-size: 1em;
            border: 1px solid #ccc;
            border-radius: 4px;
            box-sizing: border-box;
          "
        />
        <span
          id="glossary-search-count"
          style="margin-left: 0.8em; font-size: 0.88em; color: #666;"
        ></span>
      </div>
      <div id="glossary-letters" aria-label="Show the terms that start with a letter"
           style="display: flex; flex-wrap: wrap; gap: 0.3em; margin: 0 0 1.4em 0;"></div>

      <style>
        #glossary-letters button {
          min-width: 2em;
          padding: 0.15em 0.45em;
          font: inherit;
          font-size: 0.95em;
          color: var(--pst-color-primary, #2f6fb5);
          background: transparent;
          border: 1px solid var(--pst-color-border, #ccc);
          border-radius: 4px;
          cursor: pointer;
        }
        #glossary-letters button.active {
          color: var(--pst-color-background, #fff);
          background: var(--pst-color-primary, #2f6fb5);
          border-color: var(--pst-color-primary, #2f6fb5);
        }
      </style>

      <script>
      (function () {
        /* The search box filters by text; a letter button shows the terms
           that start with that letter, across all lectures. Both apply
           together. A lecture section with no matching term is hidden. */
        function initGlossarySearch() {
          var input   = document.getElementById('glossary-search');
          var count   = document.getElementById('glossary-search-count');
          var letters = document.getElementById('glossary-letters');
          if (!input) return;
          var letter = '';

          function firstLetter(dt) {
            var m = dt.textContent.trim().match(/[a-z]/i);
            return m ? m[0].toUpperCase() : '';
          }

          /* One button per letter that starts a term, plus "All". */
          var present = {};
          document.querySelectorAll('dl.glossary dt').forEach(function (dt) {
            var c = firstLetter(dt);
            if (c) present[c] = true;
          });
          function addButton(label, value) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = label;
            btn.dataset.letter = value;
            if (value === '') btn.classList.add('active');
            btn.addEventListener('click', function () {
              letter = value;
              letters.querySelectorAll('button').forEach(function (b) {
                b.classList.toggle('active', b.dataset.letter === letter);
              });
              run();
            });
            letters.appendChild(btn);
          }
          addButton('All', '');
          Object.keys(present).sort().forEach(function (c) { addButton(c, c); });

          function run() {
            var query = input.value.trim().toLowerCase();
            var filtering = query !== '' || letter !== '';
            var visible = 0;

            document.querySelectorAll('dl.glossary dt').forEach(function (dt) {
              var match = (!query || dt.textContent.toLowerCase().indexOf(query) !== -1)
                       && (!letter || firstLetter(dt) === letter);
              dt.style.display = match ? '' : 'none';
              var node = dt.nextElementSibling;
              while (node && node.tagName === 'DD') {
                node.style.display = match ? '' : 'none';
                node = node.nextElementSibling;
              }
              if (match) visible++;
            });

            /* Each lecture section: hide it when nothing in it matches, and
               hide its "Also used here" line while a filter is on. */
            document.querySelectorAll('section > h2').forEach(function (h2) {
              var section = h2.parentElement;
              var dts = section.querySelectorAll('dl.glossary dt');
              var any = Array.prototype.some.call(dts, function (dt) {
                return dt.style.display !== 'none';
              });
              section.style.display = (!filtering || any) ? '' : 'none';
              section.querySelectorAll('dl.glossary').forEach(function (dl) {
                dl.style.display = (!filtering || any) ? '' : 'none';
              });
              section.querySelectorAll('p.glossary-also').forEach(function (p) {
                p.style.display = filtering ? 'none' : '';
              });
            });

            count.textContent = filtering
              ? (visible === 1 ? '1 term found' : visible + ' terms found')
              : '';
          }

          input.addEventListener('input', run);
          input.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') { input.value = ''; run(); input.blur(); }
          });
        }

        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', initGlossarySearch);
        } else {
          initGlossarySearch();
        }
      })();
      </script>

----


.. _g-pre-read:

Pre-Read Material
=================

.. glossary::

   API key
      A secret string that identifies your account with a model provider.
      Anyone who holds it can make calls billed to you, so it lives in an
      environment variable, never in the code or the repository.
      :doc:`Pre-read </preread/index>`

   Callback
      A function you hand to ROS 2 that it runs when an event arrives, such as
      a message or a timer tick. :doc:`Pre-read </preread/index>` · :doc:`L1
      </lectures/index>`

   colcon
      The tool that builds every package in a ROS 2 workspace. :doc:`Pre-read
      </preread/index>`

   Context window
      The most tokens a model reads in one call. :doc:`Pre-read
      </preread/index>`

   Environment variable
      A name and value the shell hands to every program it starts; the place
      to keep an API key out of the code. :doc:`Pre-read </preread/index>`

   Launch file
      A file that starts several ROS 2 nodes at once, each with its own
      parameters. :doc:`Pre-read </preread/index>`

   Lifecycle node
      A ROS 2 managed node with explicit states (unconfigured, inactive,
      active, finalized) and transitions between them, for predictable
      start-up and shutdown. :doc:`Pre-read </preread/index>`

   Node (ROS 2)
      One program that takes part in the ROS 2 graph. :doc:`Pre-read
      </preread/index>` · :doc:`L1 </lectures/index>`

   Package (ROS 2)
      The unit ROS 2 builds and installs: a folder with a package.xml that
      names it and its dependencies. :doc:`Pre-read </preread/index>`

   Parameter (ROS 2)
      A named setting of one node, declared with a default value, that can be
      set at start-up without changing the code. :doc:`Pre-read
      </preread/index>`

   ROS_DOMAIN_ID
      The number that separates ROS 2 groups on one network: only nodes with
      the same ID see each other. The default is 0. :doc:`Pre-read
      </preread/index>`

   Service (ROS 2)
      One request and one reply between a client and a server, defined by a
      .srv type. :doc:`Pre-read </preread/index>` · :doc:`L1
      </lectures/index>`

   Spin
      To wait for events and run the matching callbacks until the node shuts
      down. :doc:`Pre-read </preread/index>` · :doc:`L1 </lectures/index>`

   Stateless API
      Each call stands alone, so the program must send the full conversation
      history on every call. :doc:`Pre-read </preread/index>`

   Topic
      A named channel where publishers send messages of one type and
      subscribers receive them, with no reply. :doc:`Pre-read
      </preread/index>` · :doc:`L1 </lectures/index>`

   Transport (MCP)
      How MCP messages travel between client and server: stdio (the client
      starts the server as a child process) or Streamable HTTP (the client
      posts each message to the server's endpoint). :doc:`Pre-read
      </preread/index>`

   Workspace (ROS 2)
      A folder that holds ROS 2 packages in src, and the build, install and
      log folders that colcon creates. :doc:`Pre-read </preread/index>`


.. _g-l1:

L1: Course Overview and ROS 2 Refresher
=======================================

.. glossary::

   Action (ROS 2)
      A way to ask a node for work that takes time. The client sends a goal,
      and the server accepts or rejects it. While it works, the server sends
      feedback, and the goal ends with a result and a status: SUCCEEDED,
      CANCELED or ABORTED. The client may ask to cancel, and the server
      decides. ARIAC's AGV move server rejects cancel requests; the course
      skills accept them. :doc:`L1 </lectures/index>`

   Agent
      A program that runs a loop around a large language model (LLM): observe
      the state of the world, ask the model what to do, call a tool, check the
      result, and repeat. In this course, the tools are robot skills. :doc:`L1
      </lectures/index>`

   Agent loop
      The loop an agent runs: observe the state of the world, ask the model
      what to do, call a tool, check the result, and repeat. :doc:`L1
      </lectures/index>`

   Agentic physical AI
      In this course, a robot system in which an AI agent decides what the
      robots do next, and robot skills carry out each decision in the physical
      world. Here, that world is the ARIAC factory, simulated in Gazebo.
      :doc:`L1 </lectures/index>`

   AGV
      Automated Guided Vehicle: a vehicle that carries a tray across the floor
      along a set path. ARIAC 2025 has three. Each carries one kit tray, which
      holds four cells, to the shipping station. :doc:`L1 </lectures/index>`

   AI policy
      AI tools are required in GP4 and the final demo, and you may use them to
      clarify concepts or look up syntax. You may not submit AI-generated code
      your team cannot explain, and you may use no AI during a quiz. :doc:`L1
      </lectures/index>`

   ARIAC
      Agile Robotics for Industrial Automation Competition, a NIST simulation
      testbed and competition. ENPM663 uses ARIAC 2025, a simulated EV battery
      factory with cell inspection, kit building and module construction.
      :doc:`L1 </lectures/index>`

   Assembly robot
      Task 2 has two. Robot 1 has a two-finger gripper and places four cells
      in a bottom shell. Robot 2 has no gripper: it attaches a vacuum tool,
      places the top shell and flips the module. :doc:`L1 </lectures/index>`

   Callback group
      Sets which of a node's callbacks may run at the same time: mutually
      exclusive (one at a time) or reentrant (several at once). :doc:`L1
      </lectures/index>`

   Cancel request
      A client's request to stop an action goal. The server decides whether to
      accept it, and it takes effect only when the server looks for it.
      :doc:`L1 </lectures/index>`

   Cell type
      ARIAC has two: Li-Ion at 3.6 V nominal and Ni-MH at 1.2 V nominal.
      :doc:`L1 </lectures/index>`

   Challenge
      An event ARIAC injects during a trial to test whether the system adapts:
      a conveyor malfunction, a voltage tester malfunction, a vacuum tool
      malfunction or a high-priority order. :doc:`L1 </lectures/index>`

   Competition states
      The states an ARIAC trial moves through: PREPARING, READY, STARTED,
      ORDERS_COMPLETE, ENDED. :doc:`L1 </lectures/index>`

   Course skills package
      The Python ROS 2 package given to your team with GP1. Its skills are ROS
      2 actions built on MoveIt 2 that plan paths and pick up and place cells,
      so you write no motion code. A skill accepts a cancel request. AGVs move
      with ARIAC's own action, not a skill. :doc:`L1 </lectures/index>`

   Diagnostic quiz
      An ungraded quiz on the prerequisites, in the first 20 minutes of class.
      It shows you what to review this week. :doc:`L1 </lectures/index>`

   Embodied-reasoning model
      A vision-language model (VLM) trained to answer spatial questions about
      a scene. In the final demo, a hosted one judges cell defects from camera
      images in one perception step, and your team compares it with its GP2
      lidar detector. :doc:`L1 </lectures/index>`

   Executor (ROS 2)
      Runs a node's callbacks. A single-threaded executor runs one callback at
      a time, so a slow callback delays all the others. A multi-threaded
      executor can run callbacks at the same time, but only callbacks in
      different callback groups or in one reentrant group. Not the same thing
      as a plan executor. :doc:`L1 </lectures/index>`

   Final demo
      Worth 25% of the grade. Every team's Docker image runs Task 1 and Task 2
      on one trial no team has seen, on one machine, and each team presents
      its recorded run. :doc:`L1 </lectures/index>`

   Frame (TF2)
      A coordinate frame in the tree TF2 keeps, with a transform between each
      parent and child. For example, the AGV's base frame, its tray frame and
      the tray's slot frames. :doc:`L1 </lectures/index>`

   Gantry welder
      The machine that makes the six welds of a module: four on top, two on
      the bottom. It moves on three slide joints and has a weld service and no
      gripper. :doc:`L1 </lectures/index>`

   Group project
      One of four projects, GP1 to GP4, worth 12.5% of the grade each. Each
      project extends the one before it. :doc:`L1 </lectures/index>`

   High-priority order
      A challenge in which an order ID arrives. Your team switches the feed to
      Ni-MH, builds and ships a Ni-MH kit, and submits it with that ID.
      :doc:`L1 </lectures/index>`

   Inspection bin
      The bin beside the inspection door. A cell the door stops drops into it,
      and the score charges a penalty for each good cell in it. :doc:`L1
      </lectures/index>`

   Inspection door
      The ARIAC gate that lets a cell pass only after a passing inspection
      report for it was submitted. Otherwise the door stays closed and the
      cell drops into the inspection bin. :doc:`L1 </lectures/index>` ·
      :doc:`GP1 </assignments/gp1>`

   Inspection report
      The report your system submits for each cell in Task 1: whether the cell
      passed, with an optional defect type and location. Your team builds it
      from lidar point clouds. A failing or missing report keeps the
      inspection door closed. :doc:`L1 </lectures/index>`

   Inspection robot
      Task 1 has two. Robot 1 (UR3e, Robotiq 2F-85 gripper) picks the cell off
      the moving conveyor and places it in a tester. Robot 2 (UR5e, 2F-85
      gripper) moves it to a tray or the recycling bin. :doc:`L1
      </lectures/index>`

   Joint trajectory action
      The low-level action ARIAC gives each robot. It moves the joints through
      the positions you send. It plans no path and picks up nothing. :doc:`L1
      </lectures/index>`

   Kit
      In ARIAC 2025, four cells on the tray of an AGV. The total voltage of
      the four cells must fall inside the kit voltage window. Task 1 builds
      kits. :doc:`L1 </lectures/index>`

   Kit voltage window
      The range a kit's total voltage must fall in. For four Li-Ion cells at
      3.6 V nominal, the target is 4 x 3.6 = 14.4 V and the kit tolerance is
      plus or minus 0.15 V, so the window is 14.25 V to 14.55 V. Four cells
      that each pass on their own can still fail it. :doc:`L1
      </lectures/index>`

   Module
      In ARIAC 2025, four cells in a bottom and a top shell, joined by six
      welds. :doc:`L1 </lectures/index>`

   Nominal voltage
      The voltage a cell type is meant to have: Li-Ion 3.6 V, Ni-MH 1.2 V. A
      cell outside its nominal voltage plus or minus 0.2 V goes to the
      recycling bin. :doc:`L1 </lectures/index>`

   Peer factor
      F = R / T, where R is the mean rating you receive and T is the mean of
      your team's R values. F stays between 0.6 and 1.1, and your peer score
      is 40 times F, at most 40. :doc:`L1 </lectures/index>`

   Peer review
      A rating, after each group project and the final demo, of each teammate
      and yourself from 1 to 5 on five criteria. In a project grade, 60% is
      the team's grade and 40% is your peer score. :doc:`L1 </lectures/index>`

   Physical AI
      AI that lets an autonomous system, such as a camera, a robot or a
      self-driving car, perceive the physical world, understand it, reason
      about it and act in it, by performing or orchestrating complex actions
      (NVIDIA glossary). This course works on the orchestrating part: an AI
      agent directs robot skills that already exist. :doc:`L1
      </lectures/index>`

   QoS profile
      Quality of Service settings that decide how messages are delivered on a
      ROS 2 topic: reliability, durability, history and depth. :doc:`L1
      </lectures/index>`

   Recycling bin
      The bin for a cell whose voltage is outside its range. :doc:`L1
      </lectures/index>`

   Reliability (QoS)
      The QoS setting that is either reliable or best effort. A best-effort
      publisher cannot serve a subscriber that asks for reliable delivery.
      :doc:`L1 </lectures/index>`

   Robot agility
      How well a robot copes with change. Four questions define it: adapting
      to task failures, re-planning for a new goal, swapping robots without
      reprogramming, and responding to changing conditions. :doc:`L1
      </lectures/index>`

   Sensor budget
      In ARIAC 2025, $9600 for the sensors a team places. Spending less earns
      a bonus; spending more costs points. :doc:`L1 </lectures/index>`

   SensorDataQoS
      The best-effort profile that ARIAC's break beam publishes with. A
      subscriber created with only a queue depth gets the default, reliable
      profile, so it receives nothing. :doc:`L1 </lectures/index>`

   Task 1
      The ARIAC 2025 task that inspects each cell, tests its voltage and
      builds kits of four cells on an AGV. :doc:`L1 </lectures/index>`

   Task 2
      The ARIAC 2025 task that builds a module: four cells closed in a shell
      and welded. It is part of the final demo. :doc:`L1 </lectures/index>`

   TF2
      The ROS 2 library that keeps a tree of coordinate frames, with a
      transform between each parent and child, and answers where a frame is
      relative to another at a given time. :doc:`L1 </lectures/index>`

   Tool
      A function the agent calls. In this course, the tools are robot skills.
      :doc:`L1 </lectures/index>`

   Transform
      Where a child frame sits in its parent frame, as an offset and a turn.
      TF2 keeps one transform between each parent and child and chains them to
      answer a lookup. For example, ARIAC's AGV tray frame is 0.35 m above the
      AGV's base frame. :doc:`L1 </lectures/index>`

   Vacuum tool
      One of two tools (VG-2 and VG-4) on the tool stand. Assembly robot 2
      attaches one with a service, and a grasp can fail in the vacuum tool
      malfunction challenge. :doc:`L1 </lectures/index>`

   Voltage tester
      Task 1 has two. Each publishes the voltage of the cell placed in it,
      with noise, so your team averages readings over a short window. A
      malfunctioning tester publishes -1 V with the status MALFUNCTIONING.
      :doc:`L1 </lectures/index>`

.. raw:: html

   <p class="glossary-also">Also used here: <a href="#term-Callback" target="_blank" rel="noopener">Callback</a> (Pre-read), <a href="#term-Node-ROS-2" target="_blank" rel="noopener">Node (ROS 2)</a> (Pre-read), <a href="#term-Service-ROS-2" target="_blank" rel="noopener">Service (ROS 2)</a> (Pre-read), <a href="#term-Spin" target="_blank" rel="noopener">Spin</a> (Pre-read), <a href="#term-Topic" target="_blank" rel="noopener">Topic</a> (Pre-read).</p>


.. _g-gp1:

GP1: Behavior Tree for One Kit
==============================


.. raw:: html

   <p class="glossary-also">Also used here: <a href="#term-Inspection-door" target="_blank" rel="noopener">Inspection door</a> (L1).</p>


.. _g-final-demo:

Final Demo: Full ARIAC Trial, Unseen
====================================

.. glossary::

   Unseen trial
      A trial file no team has seen, with its own ID, seed and challenge
      times, used in the final demo. :doc:`Final demo
      </assignments/final_demo>`
