====================================================
Exercises
====================================================

.. important::

   **These exercises are not submitted and they are not graded.** Nothing on
   this page goes to ELMS-Canvas.

   They exist so you can check your own understanding before the graded
   work, which is the five in-class quizzes, the four group projects and
   the final demo listed in the :doc:`syllabus </syllabus/index>`.

Five take-home exercises on the L2 toy factory and on MCP. Exercise 1 is paper and
arithmetic on the class run. Exercise 2 changes an option on the command
line. Exercise 3 changes one line of the script. Exercise 4 follows one
failure through the layers. Exercise 5 writes and serves one MCP tool. In
every exercise that runs a script, **write your prediction down first**, then
run the script and compare.

.. note::

   The script is on the :doc:`code page <l2_code>`. Work on a copy of
   ``toy_factory.py``, so the original still gives the outputs in the notes.
   Exercises 1 to 4 run offline. The runs are exact: every number in them was
   measured with Python 3.12.3 on 2026-10-12, and the same command gives the
   same output on your machine. Exercise 3 shows its change as the old line
   and the new line. Exercise 5 runs with ``mcp`` 2.3.0 from the lecture's
   virtual environment and needs no ARIAC. Its outputs were made on
   2026-10-17, with scripted calls and no model, so your outputs should
   match them exactly.


.. dropdown:: Exercise 1. Finish the Planner's Kit
   :icon: number
   :class-container: sd-border-primary
   :class-title: sd-font-weight-bold

   **Goal**

   Repeat the planner's arithmetic for the rest of the class run, then
   compare what the planner measured with what the cells really were.

   .. raw:: html

      <hr>

   **Part A. Cells 4 to 6**

   Use ``outputs/three_layers.txt`` (in the notes, :ref:`l2-toy-result` and
   the step-by-step trace after it). The planner has already put cells 1 and
   3 on AGV 1, read at 3.72 V and 3.60 V. The room for slot :math:`k` is
   :math:`0.15 - 0.05 + 0.05 \times (4 - k)` V.

   1. Cell 4 reads 3.49 V. Which slot would it fill? Compute ``off`` and
      ``room``, and say where the cell goes.
   2. Do the same for cell 5 (3.47 V).
   3. Do the same for cell 6 (3.58 V).
   4. Cell 5 does not go to AGV 1. Is it recycled? Why or why not?

   .. raw:: html

      <hr>

   **Part B. Measured against true**

   The first line of ``outputs/summary.txt`` gives each cell's true voltage.

   5. Add the four readings the planner used for the kit. Then add the four
      true voltages of the same cells. How far apart are the two totals?
   6. For each of the four cells, how far is the reading from the true
      voltage? Compare with 0.016 V, how far an average of 10 readings
      wanders by chance.

   .. raw:: html

      <hr>

   **Part C. What plan only threw away**

   Plan only shipped cells 1, 2, 4 and 6 for 14.59 V, and recycled cells 3
   and 5.

   7. Swap cell 2 out of plan only's kit and put in cell 3 instead. Is the
      kit accepted? Then try cell 5 instead of cell 2.

   .. dropdown:: Solution
      :color: success

      **Question 1.** The kit has two cells, so cell 4 would fill slot 3.

      1. Kit so far: 3.72 + 3.60 = 7.32 V.
      2. With cell 4: 7.32 + 3.49 = 10.81 V.
      3. Target for three cells: 3 × 3.6 = 10.80 V.
      4. ``off``: 10.81 − 10.80 = 0.01 V above.
      5. ``room`` for slot 3: 0.10 + 0.05 × 1 = 0.15 V.
      6. 0.01 V is within 0.15 V, so **AGV 1**.

      **Question 2.** Cell 5 would fill slot 4.

      1. Kit so far: 10.81 V. With cell 5: 10.81 + 3.47 = 14.28 V.
      2. Target for four cells: 4 × 3.6 = 14.40 V.
      3. ``off``: 14.28 is 0.12 V below 14.40.
      4. ``room`` for slot 4: 0.10 + 0.05 × 0 = 0.10 V.
      5. 0.12 V is more than 0.10 V, so the cell does not fit: **AGV 2**.

      **Question 3.** Cell 6 still fills slot 4.

      1. 10.81 + 3.58 = 14.39 V, which is 0.01 V below 14.40 V.
      2. 0.01 V is within 0.10 V, so **AGV 1**. The kit is full and ships.

      The script works with the unrounded averages. An instrumented run gave
      ``off`` = +0.0114, −0.1141 and −0.0100 V for cells 4, 5 and 6: the
      same decisions.

      **Question 4.** No. 3.47 V is inside 3.4 V to 3.8 V, so the cell is
      good. It only fails the toy's fit rule, so the planner keeps it on
      AGV 2 for a later kit. The spare tray is a simplification of the toy.
      :doc:`GP1 Task 4 </assignments/gp1>` recycles instead: before placing
      a cell in range, check that the four-cell total can still fall in
      14.25 V to 14.55 V, and recycle the cell if it cannot. Under that rule
      cell 5 would be placed: 10.81 + 3.47 = 14.28 V is inside the window.

      **Question 5.**

      1. Readings: 3.72 + 3.60 + 3.49 + 3.58 = 14.39 V.
      2. True voltages of cells 1, 3, 4 and 6: 3.73 + 3.61 + 3.52 + 3.60 =
         14.46 V.
      3. The planner's total is 0.07 V below the true total. Both are inside
         14.25 V to 14.55 V.

      **Question 6.** Cell 1: 3.72 against 3.73, 0.01 V low. Cell 3: 3.60
      against 3.61, 0.01 V low. Cell 4: 3.49 against 3.52, 0.03 V low.
      Cell 6: 3.58 against 3.60, 0.02 V low. Each one is within about twice
      0.016 V (0.032 V). This is why the planner keeps ``MARGIN`` = 0.05 V
      inside the window: its readings are not the true voltages.

      **Question 7.**

      1. Cell 3 instead of cell 2: 14.59 − 3.74 + 3.61 = 14.46 V. Accepted.
      2. Cell 5 instead of cell 2: 14.59 − 3.74 + 3.49 = 14.34 V. Accepted.

      Both cells that plan only recycled would have fixed its kit. Plan only
      lost them because it read the malfunctioning tester's −1 V as a voltage.


.. dropdown:: Exercise 2. No Retries
   :icon: number
   :class-container: sd-border-primary
   :class-title: sd-font-weight-bold

   **Goal**

   See what the executive's retry is worth, and why it belongs in the
   executive and not in the skill.

   .. raw:: html

      <hr>

   **Part A. One run**

   1. Look at the class trace ``outputs/three_layers.txt``. When does the
      first pick fail?
   2. Predict the last two lines of
      ``python3 toy_factory.py --arch "three layers" --retries 0``. Then run
      it.

   .. raw:: html

      <hr>

   **Part B. Where the retry lives**

   3. With the default ``--retries 2``, what is the chance that one pick
      fails on all three attempts?
   4. The pick skill, ``pick_from_conveyor``, never retries. It returns
      ``GRASP_FAILED`` and the executive decides. Give two reasons the
      course skills package works the same way.

   .. dropdown:: Solution
      :color: success

      **Question 1.** At 79.3 s (``pick: GRASP_FAILED, attempt 1 of 3``).
      No ``pick:`` line comes before it, so every earlier pick succeeded.

      **Question 2.** The number of retries changes nothing until a pick
      fails, so the run is the same up to 79.3 s. Then the executive has no
      attempt left:

      .. code-block:: text

           79.3 s  pick: GRASP_FAILED, attempt 1 of 1
           79.3 s  stopped cleanly: pick: GRASP_FAILED 1 times

      The executive reports the failure up, and the run stops cleanly with no
      kit.

      **Question 3.** 0.2 × 0.2 × 0.2 = 0.008 per pick, or 8 picks in 1000.

      **Question 4.**

      1. The executive knows the context and the skill does not: how many
         tries the step is worth, whether to try another cell, whether to
         stop. In GP1 your tree retries a skill that fails once and stops
         cleanly when it keeps failing.
      2. A skill that retried on its own would hide its failures. A skill
         stops and returns a failure reason, so the failures and the ARIAC
         challenges reach your code, and recovery stays your team's job
         (L7, L11).


.. dropdown:: Exercise 3. The Planner's Margin
   :icon: number
   :class-container: sd-border-primary
   :class-title: sd-font-weight-bold

   **Goal**

   Find out why the three layers shipped a bad kit on one seed, and try a
   larger safety margin.

   .. raw:: html

      <hr>

   **Part A. Seed 27**

   1. Run ``python3 toy_factory.py --seed 27 --arch "three layers"`` and
      ``python3 toy_factory.py --seed 27``. Add the four readings the planner
      used for AGV 1, and the four true voltages of the same cells.
   2. Check the planner's slot 4 decision with the readings. Why did it
      accept the fourth cell?
   3. Which cell's reading is furthest from its true voltage? Compare with
      0.016 V.

   .. raw:: html

      <hr>

   **Part B. A larger margin**

   Change one constant at the top of the script:

   .. code-block:: python

      # old
      MARGIN = 0.05       # V, the planner stays this far inside the window
      # new
      MARGIN = 0.10       # V, the planner stays this far inside the window

   4. Compute the new room for slots 1 to 4.
   5. Predict the class run (seed 1, ``--arch "three layers"``): does any
      decision change? Use the class ``off`` values for cells 1 to 6: 0.12 V
      above, 0.24 V above, 0.12 V above, 0.01 V above, 0.12 V below and
      0.01 V below.
   6. Predict cell 2's destination for seed 27. Then run both seeds.

   .. dropdown:: Solution
      :color: success

      **Question 1.** The trace:

      .. code-block:: text

            8.0 s  cell 1: tester 1 reads  3.51 V -> AGV 1
           22.0 s  cell 2: tester 2 reads  3.53 V -> AGV 1
           36.0 s  cell 3: tester 1 MALFUNCTIONING -> move to tester 2
           41.0 s  cell 3: tester 2 reads  3.65 V -> AGV 1
           55.1 s  cell 4: tester 2 reads  3.61 V -> AGV 1
           71.1 s  kit rejected: total 14.23 V is outside 14.25 to 14.55 V

      The true voltages for seed 27 are
      ``3.51 3.48 3.66 3.58 3.77 3.67 3.55 3.68 3.63 3.54``.

      1. Readings: 3.51 + 3.53 + 3.65 + 3.61 = 14.30 V.
      2. True voltages of cells 1 to 4: 3.51 + 3.48 + 3.66 + 3.58 = 14.23 V.
      3. The true total is 0.02 V below 14.25 V, so ARIAC's check rejects it.

      **Question 2.** 14.30 V is 0.10 V below 14.40 V, and the room for slot
      4 is 0.10 V, so the cell fits, just. (The unrounded ``off`` was 0.0925 V
      below, from an instrumented run.)

      **Question 3.** Cell 2: it read 3.53 V and is really 3.48 V, 0.05 V
      high. That is about three times 0.016 V. For a normal spread, about 3
      averages in 1000 land that far from the truth (0.27% beyond three
      standard deviations), and many runs test thousands of cells in all, so some
      runs meet one. The other three readings are within 0.01 V.

      **Question 4.** ``room`` = 0.15 − 0.10 + 0.05 × (4 − k):

      1. Slot 1: 0.05 + 0.15 = 0.20 V.
      2. Slot 2: 0.05 + 0.10 = 0.15 V.
      3. Slot 3: 0.05 + 0.05 = 0.10 V.
      4. Slot 4: 0.05 + 0 = 0.05 V.

      **Question 5.** No decision changes:

      1. Cell 1: 0.12 within 0.20, AGV 1.
      2. Cell 2: 0.24 above 0.15, AGV 2.
      3. Cell 3: 0.12 within 0.15, AGV 1.
      4. Cell 4: 0.01 within 0.10, AGV 1.
      5. Cell 5: 0.12 above 0.05, AGV 2.
      6. Cell 6: 0.01 within 0.05, AGV 1.

      The run gives the same trace as ``outputs/three_layers.txt``, ending
      with ``107.3 s  kit accepted: total 14.46 V``.

      **Question 6.** Cell 1: 3.51 is 0.09 V below 3.60, within 0.20, so
      AGV 1. Cell 2: 3.51 + 3.53 = 7.04 V, 0.16 V below 7.20 V, more than
      0.15 V, so **AGV 2**. After that, the readings depend on noise you
      cannot predict by hand. The run gives:

      .. code-block:: text

            8.0 s  cell 1: tester 1 reads  3.51 V -> AGV 1
           22.0 s  cell 2: tester 2 reads  3.53 V -> AGV 2
           36.0 s  cell 3: tester 1 MALFUNCTIONING -> move to tester 2
           41.0 s  cell 3: tester 2 reads  3.65 V -> AGV 1
           55.1 s  cell 4: tester 2 reads  3.61 V -> AGV 1
           69.2 s  cell 5: tester 2 reads  3.78 V -> AGV 2
           75.3 s  tester 1 OPERATIONAL again
           83.3 s  cell 6: tester 1 reads  3.68 V -> AGV 2
           97.3 s  cell 7: tester 2 reads  3.54 V -> AGV 2
          111.3 s  cell 8: tester 1 reads  3.68 V -> AGV 3
          121.3 s  pick: GRASP_FAILED, attempt 1 of 3
          129.3 s  cell 9: tester 2 reads  3.63 V -> AGV 1
          145.3 s  kit accepted: total 14.38 V

      Check: cells 1, 3, 4 and 9 are really 3.51 + 3.66 + 3.58 + 3.63 =
      14.38 V. Cell 8 goes to AGV 3 because AGV 2 already holds four spares
      (cells 2, 5, 6 and 7).


.. dropdown:: Exercise 4. One Failure, Layer by Layer
   :icon: number
   :class-container: sd-border-primary
   :class-title: sd-font-weight-bold

   **Goal**

   Trace a grasp failure that the executive cannot fix, using the three
   questions of the lecture: who sees it, who handles it, what moves up.

   .. raw:: html

      <hr>

   **Part A. Seed 113**

   1. Run ``python3 toy_factory.py --seed 113 --arch "three layers"``.
   2. Fill one row of the lecture's table (Event, Who sees it, Who handles
      it, What moves up) for this run's failure. Use the code of
      ``Executive.pick``, ``Executive.test_cell`` and ``three_layers``.
   3. The first line says cell 1 reads 3.80 V and goes to the bin, though
      3.80 V is the top of the 3.4 V to 3.8 V range. How can that be?

   .. raw:: html

      <hr>

   **Part B. One more attempt**

   4. With ``--retries 3`` the executive makes up to four attempts. What are
      the two possible outcomes of the fourth attempt, and what happens next
      in each case? Run
      ``python3 toy_factory.py --seed 113 --arch "three layers" --retries 3``
      to see which one happens.

   .. raw:: html

      <hr>

   **Part C. The skills package**

   5. In GP1, the pick skill of the course skills package fails. What does
      the skill do, and which part of your system decides what happens next?

   .. dropdown:: Solution
      :color: success

      **Question 1.** The run gives:

      .. code-block:: text

            8.0 s  cell 1: tester 1 reads  3.80 V -> bin
           16.0 s  pick: GRASP_FAILED, attempt 1 of 3
           20.0 s  pick: GRASP_FAILED, attempt 2 of 3
           24.0 s  pick: GRASP_FAILED, attempt 3 of 3
           24.0 s  stopped cleanly: pick: GRASP_FAILED 3 times

      **Question 2.**

      .. list-table::
         :header-rows: 1
         :widths: 22 22 26 30
         :class: compact-table

         * - **Event**
           - **Who sees it**
           - **Who handles it**
           - **What moves up**
         * - Grasp fails 3 times
           - Skill: ``GRASP_FAILED``, three times
           - Executive: three attempts, then gives up
           - ``pick: GRASP_FAILED 3 times`` to the top loop, which stops
             cleanly

      In the code: ``Executive.pick`` returns ``"GRASP_FAILED 3 times"``;
      ``test_cell`` turns it into a report ``{"error": ...}``; and
      ``three_layers`` sees the error and returns ``stopped cleanly``. This
      is the "Nothing, unless all 3 fail" case of the lecture's table.

      **Question 3.** The trace rounds to two decimals. An instrumented run
      gave the average as 3.80099 V, just above 3.8 V, so ``in_range`` is
      false and the planner sends the cell to the bin. Cell 1's true voltage
      is 3.80 V (the first line of ``python3 toy_factory.py --seed 113``):
      the reading noise pushed it over the edge.

      **Question 4.** Before you run: the fourth attempt either fails (the
      executive gives up, and the run stops cleanly with ``GRASP_FAILED 4
      times``) or succeeds (the run goes on and tests cell 2). It succeeds
      with probability 0.8, but only the run tells you which. The run gives:

      .. code-block:: text

            8.0 s  cell 1: tester 1 reads  3.80 V -> bin
           16.0 s  pick: GRASP_FAILED, attempt 1 of 4
           20.0 s  pick: GRASP_FAILED, attempt 2 of 4
           24.0 s  pick: GRASP_FAILED, attempt 3 of 4
           32.0 s  cell 2: tester 2 reads  3.63 V -> AGV 1
           46.0 s  cell 3: tester 1 MALFUNCTIONING -> move to tester 2
           51.0 s  cell 3: tester 2 reads  3.61 V -> AGV 1
           65.1 s  cell 4: tester 2 reads  3.61 V -> AGV 1
           71.2 s  tester 1 OPERATIONAL again
           79.2 s  cell 5: tester 1 reads  3.54 V -> AGV 1
           95.2 s  kit accepted: total 14.35 V

      The fourth attempt succeeded, and the kit was accepted.

      **Question 5.** The skill stops and returns a failure reason in its
      action result. It never retries the task itself. Your behavior tree,
      the executive, reads the result and decides: retry, try something else,
      or stop cleanly.


.. dropdown:: Exercise 5. Serve a Kit Tool Through MCP
   :icon: number
   :class-container: sd-border-primary
   :class-title: sd-font-weight-bold

   **Goal**

   The L8 lecture says the orchestrator should do the voltage sums, and that "a
   tool that computes the window is the other option". Write that tool, serve
   it through MCP the way ``lecture2/code/skills_mcp_server.py`` serves the skill tools,
   then list it and call it from a client.

   The skill tools need ARIAC, so this server holds only the new tool. Run it
   with the ``mcp`` package 2.3.0, for example from the lecture's virtual
   environment, ``/opt/enpm663_lecture_venv``, in the course container.

   .. raw:: html

      <hr>

   **Part A. The tool**

   1. Write ``kit_mcp_server.py``. Define ``kit_window(voltages)``: it takes a
      list of exactly three floats, and returns the kit total and the range
      the fourth Li-Ion cell must read (the kit window, clipped to the cell
      range). Use ``Annotated`` and pydantic's ``Field`` to require exactly
      three values. Register it as ``skills_mcp_server.py`` registers each
      skill tool: ``server.tool(name=..., description=...)(function)``.
   2. Name the tool ``kit_window``, not ``kit-window``. Why?
   3. Before you run anything, predict the input schema MCP will write for
      ``voltages``.

   .. raw:: html

      <hr>

   **Part B. The calls**

   4. Write ``kit_mcp_client.py`` from ``lecture2/code/skills_mcp_client.py``: start
      ``kit_mcp_server.py`` in place of the skills server, drop the
      ``sim_session`` lines and the ``sys.path`` line above them (no ARIAC
      here), and call ``kit_window`` with
      ``[3.55, 3.62, 3.70]`` and with ``[3.55, 3.62]``. Predict ``is_error``
      and the result of each call.
   5. Why is a tool for this sum better than writing the three voltages into
      the prompt?

   .. dropdown:: Solution
      :color: success

      **Question 1.** The server:

      .. code-block:: python

         """Exercise 5: one tool, kit_window, served through MCP over stdio. No ARIAC."""
         from typing import Annotated

         from mcp.server.mcpserver import MCPServer
         from pydantic import Field

         KIT_MIN, KIT_MAX = 14.25, 14.55    # 4 x 3.6 V +/- 0.15 V (CellTypes.msg)
         CELL_MIN, CELL_MAX = 3.4, 3.8      # 3.6 V +/- 0.2 V (CellTypes.msg)


         def kit_window(voltages: Annotated[list[float], Field(min_length=3, max_length=3)]) -> dict:
             total = sum(voltages)
             low = max(KIT_MIN - total, CELL_MIN)     # kit minimum, raised to the cell minimum
             high = min(KIT_MAX - total, CELL_MAX)    # kit maximum, capped at the cell maximum
             return {"total": round(total, 2), "low": round(low, 2), "high": round(high, 2)}


         server = MCPServer("kit-tools")
         server.tool(name="kit_window",
                     description="The range of voltages the fourth Li-Ion cell must read, "
                                 "given the three cells already in the kit.")(kit_window)

         if __name__ == "__main__":
             server.run("stdio")

      **Question 2.** The same tool may also go to Gemini as a function
      declaration, and the Gemini guide says to name functions "without
      spaces, periods, or dashes". That is why L6's ``move-agv`` is the tool
      ``move_agv`` in L8.

      **Question 3.** As for the skill tools, MCP wrote the schema from the
      type hints: ``list[float]`` became ``"type": "array"`` with
      ``"items": {"type": "number"}``, and ``Field(min_length=3,
      max_length=3)`` became ``minItems`` 3 and ``maxItems`` 3. The
      ``tool:`` line of the output under Question 4 shows it.

      **Question 4, the client.** The lines that differ from
      ``skills_mcp_client.py``:

      .. code-block:: python

         SERVER = StdioServerParameters(command=sys.executable, args=["kit_mcp_server.py"], env=dict(os.environ))
         CALLS = [("kit_window", {"voltages": [3.55, 3.62, 3.70]}),
                  ("kit_window", {"voltages": [3.55, 3.62]})]

      and the ``__main__`` block is only ``asyncio.run(main())``. Run it from
      the folder that holds both files:

      .. code-block:: bash

         /opt/enpm663_lecture_venv/bin/python kit_mcp_client.py

      The output (``mcp`` 2.3.0, run on 2026-10-17):

      .. code-block:: text

         tool: kit_window
             voltages: {"items": {"type": "number"}, "maxItems": 3, "minItems": 3, "title": "Voltages", "type": "array"}
         call: kit_window({"voltages": [3.55, 3.62, 3.7]})
           is_error: False
           result: {"total": 10.87, "low": 3.4, "high": 3.68}
         call: kit_window({"voltages": [3.55, 3.62]})
           is_error: True
           result: Error executing tool kit_window: 1 validation error for kit_windowArguments
           result: voltages
           result:   List should have at least 3 items after validation, not 2 [type=too_short, input_value=[3.55, 3.62], input_type=list]

      The server also wrote one line to standard error:
      ``Tool 'kit_window' rejected arguments: ['voltages']``.

      **Question 4, the two calls.**

      1. Three voltages: the tool runs, ``is_error`` is ``False``. The total
         is 3.55 + 3.62 + 3.70 = 10.87 V. Low: 14.25 − 10.87 = 3.38 V,
         raised to the cell minimum, 3.4 V. High: 14.55 − 10.87 = 3.68 V,
         below the cell maximum of 3.8 V, so it stays. These are the
         L8 lecture's numbers.
      2. Two voltages: the server's argument check refuses the call before
         the function runs, so ``is_error`` is ``True``, as for AGV 4 in the
         lecture.

      ``json.dumps`` prints the input 3.70 as ``3.7``; it is the same number.

      **Question 5.** A tool returns a
      number the code computed, so a model's arithmetic slip cannot put a bad
      cell in the kit. The model only has to read "3.4 to 3.68" and pick a
      cell, and the orchestrator's semantic check (Exercise 3 on the :doc:`L8 exercises page
      </lectures/lecture8/l8_exercises>`) still checks
      the final total before any robot moves.
