Syllabus
========

.. role:: reading
.. role:: quiz
.. role:: assignment
.. role:: no-class

.. note::

   The authoritative, printable syllabus is the PDF distributed on
   ELMS-Canvas. This page mirrors it. If the two ever disagree, the
   Canvas PDF governs. Please report the discrepancy.

Prerequisites
-------------

Working knowledge of ROS 2 and Python is required. The course does not teach
the basics of either one. You should have the skills below before Week 1.

.. list-table::
   :widths: 24 76
   :class: compact-table

   * - **ROS 2**
     - - Create and manage ROS 2 packages and workspaces.
       - Write publishers, subscribers, services, and action clients and
         servers in Python.
       - Use launch files, parameters and basic command-line tools
         (``ros2 topic``, ``ros2 node``).
       - Read C++ ROS 2 code. Writing C++ is not a prerequisite.
   * - **Python**
     - - Write Python programs with functions, classes, modules, lists and
         dictionaries. Every group project requires Python programming.
       - Use NumPy arrays: indexing, slicing, and matrix products. L5 reads
         lidar point clouds into NumPy arrays.
       - Create a virtual environment and install packages with pip. The
         PDDL planner (L6) and the LLM libraries (L8 on) are installed this
         way.
   * - **Robotics and math**
     - - Coordinate frames and transforms: a pose as a position and an
         orientation (a quaternion), a 4 by 4 transform matrix, and chaining
         transforms from one frame to another. L1, L5 and L10 use them with
         TF2.
       - Vectors and matrices: products, and solving a least-squares fit. L5
         fits a cylinder to lidar points and L10 uses the 3 by 3 camera
         matrix.
       - Basic statistics: the mean and the standard deviation. L12 uses
         them to judge whether a difference between two systems is more than
         chance.
       - Robot basics: what the joints and the gripper of a robot arm are,
         and what a camera image and a lidar point cloud hold.
   * - **Tools**
     - - Work in a Linux terminal on Ubuntu: move between folders, edit
         files, run scripts, and set environment variables.
       - Use Git and GitHub well: clone, branch, commit, push and pull,
         resolve a merge conflict, and open and review a pull request. The
         course does not teach them.
       - Docker basics help but are not required: building an image and
         running a container. The final demo runs from a Dockerfile.

**What you do not need.** You do not need earlier experience with perception,
motion planning, task planning, behavior trees, PDDL, MoveIt 2, or LLM and
VLM programming. The lectures teach them, and the pre-read pages before L1,
L2, L6 and L8 cover the background.

.. admonition:: Not sure about your ROS 2 background?
   :class: tip

   L1 includes a refresher on the ROS 2 topics this course uses most
   (QoS, executors, actions and TF2) and an **ungraded diagnostic
   quiz** on ROS 2, Git and GitHub. You and the instructor see your score.
   Read the ROS 2 Refresher pre-read before L1, and talk to the instructor
   in Week 1 if the diagnostic shows gaps.


Course and Instructor
---------------------

.. list-table::
   :widths: 30 70
   :class: compact-table

   * - **Credits**
     - 3
   * - **Dates**
     - Jan 27 to May 5, 2027 (spring break Mar 14 to 21)
   * - **Time**
     - Wednesdays, 7:00 to 9:40 pm
   * - **Sections**
     - 0101 (in person, room TBA) and RO01 (online, details on ELMS)
   * - **Instructor**
     - Zeid Kootbally, ``zeidk@umd.edu``
   * - **Office hours**
     - By appointment

Email replies come within 24 hours on weekdays. Use email for personal or
academic concerns, not for due dates and point values
already in this syllabus. Important announcements, including project and
due date changes, are posted on ELMS: turn on its notifications.


Grade Breakdown
---------------

These six numbers add up to your grade. There is nothing else.

.. list-table::
   :header-rows: 1
   :widths: 60 40
   :class: compact-table

   * - Component
     - % of course grade
   * - GP1: Behavior Tree for One Kit
     - 12.5%
   * - GP2: Cell Inspection
     - 12.5%
   * - GP3: PDDL Planner and BT Executor
     - 12.5%
   * - GP4: LLM Agent with VLM Grounding
     - 12.5%
   * - Final demo
     - 25%
   * - Quizzes (5, equally weighted)
     - 25%
   * - **Total**
     - **100%**

- The four group projects and the final demo make up the **final project**,
  **75%** of the course.
- **Each of the five project grades is 60% team project grade and 40% peer
  review score.** See :ref:`peer-evaluation`.
- **The final demo counts twice as much as a group project.** It is the only
  deliverable graded on an ARIAC trial your team has never seen.
- **There is no final exam.** The final demo, with its presentation, is the
  capstone assessment.


Letter Grades
~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1
   :widths: 25 25 25 25
   :class: compact-table

   * - Grade
     - Cutoff
     - Grade
     - Cutoff
   * - A+
     - 97.00%
     - C+
     - 77.00%
   * - A
     - 94.00%
     - C
     - 74.00%
   * - A-
     - 90.00%
     - C-
     - 70.00%
   * - B+
     - 87.00%
     - D+
     - 67.00%
   * - B
     - 84.00%
     - D
     - 64.00%
   * - B-
     - 80.00%
     - D-
     - 60.00%

F is anything below 60.00%.

.. warning::

   Cutoffs are applied consistently to every student: **89.99 is not 90.00.**


Late Work
~~~~~~~~~

- Group projects: **10% deduction per calendar day, maximum 3 days**, zero
  thereafter.
- **The projects are cumulative**, so late days on one project are days
  taken out of the next one.
- Extensions are granted only when more than one team needs more time on the
  same submission.
- No quiz or group project is dropped. The final demo is required, and
  nothing replaces its grade.


Quizzes
-------

Five quizzes, each worth **5%** of the course grade, plus an ungraded
diagnostic quiz in Week 1.

.. list-table::
   :header-rows: 1
   :widths: 25 15 20 40
   :class: compact-table

   * - Quiz
     - Week
     - Date
     - Covers
   * - Diagnostic (ungraded)
     - 1
     - 01/27
     - ROS 2 prerequisites
   * - Quiz 1
     - 4
     - 02/17
     - L1 to L3
   * - Quiz 2
     - 5
     - 02/24
     - L4
   * - Quiz 3
     - 7
     - 03/10
     - L5 and L6
   * - Quiz 4
     - 10
     - 03/31
     - L7 and L8
   * - Quiz 5
     - 12
     - 04/14
     - L9 and L10

- Quizzes are given at the start of class, on Canvas or on paper, and last
  20 minutes.
- **Closed notes**: no notes, no external tools, no AI.
- Quizzes are taken in class, unless you are registered in the online
  section. Absent students cannot take a quiz.

.. note::

   The questions inside a lecture's deck are a different thing entirely.
   Those are **not submitted and not graded**.


Team Formation
--------------

- All project work is team-based.
- **Team size: 3 students.** Teams of 2 are allowed only with instructor
  approval, for example when the class size does not divide evenly or for
  online students. Teams of 4 or more are not permitted.
- **Teams are formed in Week 2**, in L2, the day GP1 is posted.
- Teams stay together for all four group projects and the final demo, so the
  peer review record builds up over the semester.
- A team change needs a written reason and instructor approval. It is
  expected only when peer review documents a lasting imbalance.


The Team Charter
~~~~~~~~~~~~~~~~

When teams form in Week 2, the first deliverable is not code. Each team
writes one page and posts it to ELMS before L3:

- **Who owns what.** Name a primary and a backup for each part of the
  system. Ownership is accountability, not exclusivity.
- **When you meet.** A recurring time, agreed now.
- **How you use git.** Branch names, who reviews, what must pass before a
  merge.
- **What happens when someone goes quiet.** How long before the team raises
  it, and with whom.
- **How you will use AI tools.** One convention for the whole team.


.. _peer-evaluation:

Peer Review
-----------

Your project grade is not purely a team grade. Each of the five project grades
(GP1, GP2, GP3, GP4 and the final demo) has two parts:

.. list-table::
   :header-rows: 1
   :widths: 70 30
   :class: compact-table

   * - Component
     - Share
   * - Team project grade
     - 60%
   * - Peer review score
     - 40%

- Each student fills in the :doc:`peer review form </assignments/peer_review>`
  on the course site within **48 hours** of every project deadline and of the
  final demo. The form sends the answers to the instructor.
- The form is **not optional**. Not submitting yours forfeits your own peer
  review score for that project. Your teammates' scores are unaffected.
- Each member is responsible for understanding the **whole** submission, not
  only the part they wrote. You may be asked to walk through any part of it.
- Ratings are confidential. Teammates see only their final peer score, never
  who rated them what, and never the comments.

.. important::

   Forty percent is a lot, and that is deliberate. On a team project, the
   person who knows who did the work is not the instructor. The form rates
   **contribution**, not whether people liked each other.


The form
~~~~~~~~

Rate each teammate, **and yourself**, on five criteria.

Scale: **1** = well below what the team needed, **3** = a fair share,
**5** = carried more than their share, and did it well.

.. list-table::
   :header-rows: 1
   :widths: 5 25 70
   :class: compact-table

   * - #
     - Criterion
     - What it means
   * - 1
     - Technical contribution
     - Wrote, debugged, or tested a meaningful part of the submission.
   * - 2
     - Reliability
     - Did what they said, when they said. Told the team early when they
       could not.
   * - 3
     - Communication
     - Kept the team informed, asked when stuck, answered when asked.
   * - 4
     - Understanding
     - Can explain any part of the submission, including parts they did
       not write.
   * - 5
     - Collaboration
     - Reviewed others' work, helped unblock teammates, handled
       disagreement well.

**One required sentence per teammate** that describes the specific thing they
contributed. "Worked hard" and "did their part" do not count. "Wrote the
obstacle-detection subscriber and found the timer bug in the search
node" does.

**Your self-rating** is not used in your score. It is compared with what your
teammates said, and a large gap is one of the things that triggers a
conversation.

**One optional question:** is there anything the instructor should know
about how this team worked?


How to submit
~~~~~~~~~~~~~

Fill in the :doc:`peer review form </assignments/peer_review>` on the course
site. The form builds the message below and sends it to the instructor,
``zeidk@umd.edu``. You do not write an email by hand.

**Subject line:**

.. code-block:: text

   [ENPM663] GP1 peer evaluation - Team X

**Body.** The form writes one block per teammate, then your own block, then the
optional question. This example shows what it sends:

.. code-block:: text

   Project: GP1
   Team: X
   From: Alice Nguyen

   --- Bob Ortiz ---
   Technical contribution: 3
   Reliability: 3
   Communication: 3
   Understanding: 3
   Collaboration: 4
   What they contributed: Wrote the launch file and the YAML
   parameters, and the README.

   --- Carol Singh ---
   Technical contribution: 5
   Reliability: 5
   Communication: 4
   Understanding: 5
   Collaboration: 5
   What they contributed: Wrote the custom message and the
   obstacle-detection subscriber, and found the timer bug in the search node.

   --- Alice Nguyen (self) ---
   Technical contribution: 4
   Reliability: 5
   Communication: 4
   Understanding: 4
   Collaboration: 4
   What I contributed: Wrote the search node's publisher and
   recorded the demo video.

   Anything the instructor should know: (optional)


How the score is computed
~~~~~~~~~~~~~~~~~~~~~~~~~

For each student, take the mean of the ratings **received** from teammates
across all five criteria. Call it :math:`R`. Take the team's mean of all
:math:`R` values. Call it :math:`T`. The student's peer factor is

.. math::

   F = \frac{R}{T}, \quad \text{clamped to } [0.6,\ 1.1]

Peer score for the project :math:`= 40 \times F`, capped at 40. The team
project grade supplies the other 60.

What this does in practice:

- A team where everyone rates everyone 5 gets :math:`F = 1.0` for everyone.
  So does a team where everyone rates everyone 3. Generous ratings do not
  inflate anyone. Only **relative differences** move the score.
- A member rated a full point below their teammates on a three-person team
  lands near :math:`F = 0.8`, an 8-point loss on a 100-point project.
- The clamp keeps a single project from being decided entirely by peer
  ratings. The floor is 0.6, so the worst case for a member who did
  contribute something is a 16-point loss. Genuine non-contribution is
  handled by the instructor, not by the formula.

**Worked example: Team X on GP1**

Team X's project scored 82 out of 100. Three members: Alice, Bob and Carol.
Each rated the other two on the five criteria. Received ratings, averaged
over the five criteria:

.. list-table::
   :header-rows: 1
   :widths: 16 21 21 21 21
   :class: compact-table

   * - Rated
     - From Alice
     - From Bob
     - From Carol
     - Received mean :math:`R`
   * - Alice
     - (self)
     - 4.6
     - 4.4
     - 4.5
   * - Bob
     - 3.0
     - (self)
     - 3.2
     - 3.1
   * - Carol
     - 4.8
     - 4.6
     - (self)
     - 4.7

Team mean :math:`T = (4.5 + 3.1 + 4.7) / 3 = 4.1`. The table rounds
:math:`F` to two decimals before it multiplies.

.. list-table::
   :header-rows: 1
   :widths: 12 18 14 22 16 18
   :class: compact-table

   * - Student
     - :math:`R / T`
     - :math:`F` after clamp
     - Peer score (40 × :math:`F`, cap 40)
     - Team part (60% of 82)
     - Individual grade
   * - Alice
     - 4.5 / 4.1 = 1.10
     - 1.10
     - 40.0 (capped from 44)
     - 49.2
     - **89.2**
   * - Bob
     - 3.1 / 4.1 = 0.76
     - 0.76
     - 30.4
     - 49.2
     - **79.6**
   * - Carol
     - 4.7 / 4.1 = 1.15
     - 1.10
     - 40.0 (capped from 44)
     - 49.2
     - **89.2**

Read across a row. The team part is the same 49.2 for everyone, since it is
60% of the shared project grade. The peer part is where the rows differ.
Bob's teammates rated him about a point and a half below the others, and
that costs him roughly 10 points against them on a 100-point project. Alice
and Carol both hit the cap, so the small difference between them disappears.
The peer score rewards pulling your weight, not out-rating a teammate who
also pulled theirs.

**The same team, rating everyone 5.** Every :math:`R` would be 5.0,
:math:`T` would be 5.0, every :math:`F` would be 1.0, and every member would
receive 40 + 49.2 = 89.2. Generosity changes nothing.

**Then scaled.** GP1 is 12.5% of the course grade, so Bob's 79.6 gives
79.6 × 0.125 = 9.95 points of the course grade, and Alice's and Carol's 89.2
gives 11.15. The final demo is 25% of the course grade, so its individual grade
is multiplied by 0.25 the same way.

**With three members, one opinion carries a lot.** Each :math:`R` is the
mean of only two ratings. Bob's 3.1 came from a 3.0 and a 3.2, which agree,
so the score stands. If it had come from a 2.0 and a 4.2, the mean would be
the same 3.1 but the divergence rule below fires and the instructor reads
the comments before applying it.


Rules
~~~~~

- **Not submitting the evaluation forfeits your own peer score** for that
  project. Late evaluations are not accepted outside the documented-absence
  process.
- **No AI. Use your own sentences.**
- **Ratings that diverge sharply are read, not just averaged.** If one
  member rates a teammate two or more points below the others, or a
  self-rating differs from the received ratings by two or more points, the
  instructor reads the comments and may talk to the team before applying
  the score.
- **Reported non-contribution is a separate process.** If a teammate did
  not contribute to a project, say so in the optional question. The
  instructor follows up with the whole team, and the outcome may be a zero
  on the project for that member rather than a clamped factor.
- **Retaliation** for an honest evaluation is an academic integrity matter.


Where the formula comes from
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Dividing a student's mean received rating by the team mean is the standard
way of turning peer ratings into an individual weighting, in use since the
early 1990s. Goldfinch and Raeside [1]_ introduced it, and Conway, Kember,
Sivan and Wu [2]_ reduced it to the single multiplicative factor used here.
Kaufman, Felder and Fuller [3]_ applied it in engineering courses with
self-ratings excluded and a maximum factor of 1.10, which is the ceiling
used here. It is also the "adjustment factor" computed by CATME [4]_, the
most widely used peer evaluation instrument in engineering education,
whose five rating dimensions the criteria above condense, and the factor
computed by SPARK [5]_. The five sources apply the factor to the whole
team grade; this course applies it to the 40% peer share only, and adds a
floor of 0.6, so that a single project cannot be decided entirely by peer
ratings.

.. [1] Goldfinch, J. and Raeside, R. (1990). Development of a peer
   assessment technique for obtaining individual marks on a group project.
   *Assessment & Evaluation in Higher Education*, 15(3), 210 to 231.
.. [2] Conway, R., Kember, D., Sivan, A. and Wu, M. (1993). Peer assessment
   of an individual's contribution to a group project. *Assessment &
   Evaluation in Higher Education*, 18(1), 45 to 56.
   https://doi.org/10.1080/0260293930180104
.. [3] Kaufman, D. B., Felder, R. M. and Fuller, H. (2000). Accounting for
   individual effort in cooperative learning teams. *Journal of Engineering
   Education*, 89(2), 133 to 140.
   https://doi.org/10.1002/j.2168-9830.2000.tb00507.x
.. [4] Ohland, M. W., Loughry, M. L., Woehr, D. J., Bullard, L. G., Felder,
   R. M., Finelli, C. J., Layton, R. A., Pomeranz, H. R. and Schmucker,
   D. G. (2012). The Comprehensive Assessment of Team Member Effectiveness:
   development of a behaviorally anchored rating scale for self and peer
   evaluation. *Academy of Management Learning & Education*, 11(4),
   609 to 630. See also https://info.catme.org/instructor-faq/what-is-the-adjustment-factor/
.. [5] Freeman, M. and McKenzie, J. (2002). SPARK, a confidential web-based
   template for self and peer assessment of student teamwork: benefits of
   evaluating across different subjects. *British Journal of Educational
   Technology*, 33(5), 551 to 569. https://doi.org/10.1111/1467-8535.00291


.. _ai-disclosure:

Academic Integrity and Generative AI
------------------------------------

Some submissions are checked with Turnitin on ELMS. The University's Code of
Academic Integrity applies to all work, and all cases of academic dishonesty
are handled under it.

.. list-table::
   :header-rows: 1
   :widths: 30 20 20 30
   :class: compact-table

   * - Assessment
     - Open notes
     - Use AI
     - Work in teams
   * - Group projects and final demo
     - Yes
     - Yes, see below
     - Yes
   * - Quizzes
     - No
     - No
     - No

- **AI tools are required** in GP4 and the final demo: the system you build
  calls an LLM and a VLM. Your team must design and debug the code that
  calls them.
- You may use AI tools to clarify concepts or look up syntax on any group
  project, but the submitted code and report must be your team's own work.
- **Submitting AI-generated code that your team cannot explain is a
  violation.** Any team member may be asked to explain any part of the
  submission.
- Course assistance websites (such as CourseHero) are not permitted as
  sources unless the instructor explicitly allows them.
- Every team member signs the honor pledge on each group project
  submission: *"I pledge on my honor that I have not given or received any
  unauthorized assistance on this group project."* The same pledge applies
  to each quiz.


.. _course-schedule:

Course Schedule
---------------

Lectures meet on **Wednesdays**. The first lecture is **January 27, 2027**
and the last class is **May 5, 2027**. Spring break (**Mar 14 to 21**)
includes Wednesday Mar 17, so there is no class that week. Dates below are
given as MM/DD.

**Color key:** :reading:`pre-read material`; :quiz:`quizzes`;
:assignment:`group projects and final demo posted or due`;
:no-class:`no class`.

.. list-table::
   :header-rows: 1
   :widths: 10 8 34 20 28
   :class: compact-table schedule-table

   * - Date
     - Week
     - Topic
     - Lecture
     - Deliverable
   * - 01/27
     - 1
     - Course Overview and ROS 2 Refresher
     - L1
     - | :reading:`Read before class: ROS 2 Refresher`
       | :quiz:`Diagnostic quiz (ungraded)`
   * - 02/03
     - 2
     - System Architectures for Agentic Robotics
     - L2
     - | :reading:`Read before class: MCP`
       | Teams formed
       | :assignment:`GP1 posted`
   * - 02/10
     - 3
     - Knowledge Representation for Agentic Robotics
     - L3
     - Team charter due
   * - 02/17
     - 4
     - Behavior Trees for Task Execution
     - L4
     - :quiz:`Quiz 1`
   * - 02/24
     - 5
     - Sensing and Perception for Robotic Systems
     - L5
     - | :quiz:`Quiz 2`
       | :assignment:`GP1 due, GP2 posted`
   * - 03/03
     - 6
     - Task-Level Planning with PDDL
     - L6
     - :reading:`Read before class: PDDL Primer`
   * - 03/10
     - 7
     - Plan Execution Patterns with Behavior Trees
     - L7
     - | :quiz:`Quiz 3`
       | :assignment:`GP2 due, GP3 posted`
   * - 03/17
     -
     - :no-class:`Spring break: no class`
     -
     -
   * - 03/24
     - 9
     - LLM Agents I: Agent Loops, Tool Use, and Structured Output
     - L8
     - :reading:`Read before class: LLM Prompting`
   * - 03/31
     - 10
     - LLM Agents II: VLM Grounding and Agentic Replanning
     - L9
     - | :quiz:`Quiz 4`
       | :assignment:`GP3 due, GP4 posted`
   * - 04/07
     - 11
     - Frames, Transforms, and Motion Planning
     - L10
     -
   * - 04/14
     - 12
     - Recovery, Robustness, and Failure Handling for Agentic Systems
     - L11
     - | :quiz:`Quiz 5`
       | :assignment:`Final demo specification posted`
   * - 04/21
     - 13
     - Evaluation and Measurement Science for Agentic Systems
     - L12
     - :assignment:`GP4 due Fri 04/23`
   * - 04/28
     - 14
     - The Physical AI Frontier: VLAs, Robot Foundation Models, and World
       Models
     - L13
     -
   * - 05/05
     - 15
     - Final demo and presentations
     -
     - :assignment:`Final demo`

.. note::

   This is a tentative schedule, subject to change as necessary. Monitor
   ELMS-Canvas for current deadlines. If the university closes for a long
   period, the schedule, deadlines and assignments are adjusted to the dates
   missed.


Final Project: Building an Agentic Factory Cell
-----------------------------------------------

The course grade is built around a single **final project** made of four
cumulative group projects (GP1 to GP4) and a final demo. Each GP extends
your team's system from the previous one, so that by the final demo your
team has an LLM agent that runs a full ARIAC 2025 trial.

The robot arms move through the **course skills package**: Python ROS 2
actions for picking and placing parts, built on MoveIt 2 and provided with
GP1. Your team decides what the robots do; the skills package carries it
out. L10 shows how the skills are built. Your team moves the AGVs with
ARIAC's own AGV move action.

Write your behavior trees, the code that runs the planner and your LLM agent
in Python. You may write your team's other nodes in C++, for example a
perception node, if your Dockerfile builds them.

In ARIAC 2025, a cell on the inspection conveyor reaches the inspection
robot only if your team has submitted a passing inspection report for it.
A failing or missing report keeps the inspection door closed, and the cell
drops into the inspection bin. So every project submits an inspection report
for every cell.

.. list-table::
   :header-rows: 1
   :widths: 30 10 10 10 40
   :class: compact-table

   * - Component
     - Posted
     - Due
     - Weight
     - Cumulative Output
   * - GP1: Behavior Tree for One Kit
     - Week 2
     - Week 5
     - 10%
     - A ``py_trees_ros`` tree that builds and ships one kit.
   * - GP2: Cell Inspection
     - Week 5
     - Week 7
     - 10%
     - Lidar within the sensor budget, defect detection from point clouds,
       an inspection report for every cell.
   * - GP3: PDDL Planner and BT Executor
     - Week 7
     - Week 10
     - 10%
     - A PDDL plan for Task 1, run by a plan-to-BT executor, with
       replanning.
   * - GP4: LLM Agent with VLM Grounding
     - Week 10
     - Week 13
     - 10%
     - An LLM agent in place of the PDDL planner, grounded by a VLM, that
       handles the ARIAC challenges.
   * - **Final demo**
     - Week 12
     - Week 15
     - 20%
     - GP1 to GP4 integrated for Task 1 and Task 2, run by the instructor
       from your Docker image on an unseen trial, with a presentation.

**GP1: Behavior Tree for One Kit.** Build a ``py_trees_ros`` behavior tree
that builds one kit: feed cells onto the inspection conveyor, submit a
passing inspection report for each cell, read their voltages, recycle the
cells outside the voltage range, place four cells on an AGV tray, move the
AGV to shipping and submit the kit. The leaves call the course skills
package and the ARIAC services. No defect detection yet. GP1 comes with a
starter tree: Weeks 2 and 3 go to setup, the skills package and the ARIAC
services, and the tree work follows L4 (Week 4).

**GP2: Cell Inspection.** Place lidar sensors around the inspection
conveyor within the ARIAC sensor budget, as ARIAC 2025 requires, and detect
dents, scratches and bulges from the point clouds. Submit an inspection
report for each cell before it reaches the inspection door: a failing
report sends the cell into the inspection bin. The GP1 tree then reads the
voltage of each cell that passes and places or recycles it. Keep one record
per cell that joins the two checks, and report the precision and recall of
your detector.

**GP3: PDDL Planner and BT Executor.** Write a PDDL domain for Task 1 with
the two inspection robots and the AGVs, and execute its plans through a
behavior tree built from the plan. Replan when a cell fails inspection.
Choosing four cells that meet the kit voltage tolerance is a numeric
problem, so it is a separate selection step.

**GP4: LLM Agent with VLM Grounding.** Replace the PDDL planner with an LLM
agent that calls the robot skills as tools (through MCP if you choose) and
returns structured output checked against a JSON schema. A VLM describes
the cells for the agent. Test the agent on the situations GP3's domain does
not model: a conveyor malfunction, a voltage tester malfunction and
high-priority orders. (The vacuum tool malfunction affects only Task 2, so
the final demo tests it.) Compare it with GP3 on the same trials.

**Final demo.** Integrate GP1 to GP4 into one system that runs a full trial,
Task 1 and Task 2 (the assembly robots and the gantry welder). A hosted
embodied-reasoning model judges cell defects from camera images over the
inspection conveyor, and is scored with precision and recall on the same
cells as your GP2 lidar detector. The code freeze is Friday, April 30, 2027, at 11:59 pm. The trial used
for grading is unseen: before the Week 15 class, the instructor runs every team's Docker image on
it, on one machine, and each team presents with its recorded run.
Each team presents for 5 to 6 minutes: architecture, design decisions,
failure modes met and how they were handled, followed by 3 minutes of
questions, one for each team member. Your solution runs from a
Dockerfile, as ARIAC requires.

.. note::

   See the :doc:`Final Project </assignments/index>` page for the
   specifications, rubrics and submission instructions as each project is
   posted.


Required Software and Tools
---------------------------

.. list-table::
   :header-rows: 1
   :widths: 30 70
   :class: compact-table

   * - Component
     - Details
   * - Operating System
     - Ubuntu 24.04 LTS (Noble Numbat)
   * - ROS 2
     - Jazzy Jalisco
   * - Simulator
     - Gazebo Harmonic
   * - Testbed
     - ARIAC 2025 (Docker or native)
   * - Robotics tools
     - MoveIt 2, ``py_trees_ros``, OpenCV, Unified Planning Framework or
       Fast Downward
   * - AI access
     - From GP4 on: Google Gemini by default. For development, your team uses its own
       free-tier Gemini API key. The course Gemini key runs only the graded
       GP4 and final demo evaluations. A team may run a local open-weight
       model instead, as the GP4 and final demo pages allow.
   * - IDE
     - Visual Studio Code (recommended)
   * - Version Control
     - Git + GitHub

See the :doc:`ARIAC Testbed </ariac/ariac>` pages for installation.


University Policies
-------------------

Graduate courses follow the University of Maryland's course-related
policies: academic integrity, student and instructor conduct, accessibility
and accommodations, attendance and excused absences, grades and appeals,
and copyright. See https://gradschool.umd.edu/course-related-policies for
the full set. The Canvas PDF lists the campus resources (Accessibility &
Disability Service, counseling, basic needs, veteran resources) and the
mandatory reporting notice.
