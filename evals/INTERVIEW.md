# Would this plugin have helped you last year? An interview for senior test engineers

*Version 1 · respondent: a senior test engineer or SDET · answer type: yes or no, plus a list of what is missing · about 30 minutes, or 8 for the starred questions*

Answer at any depth, in any order, and skip freely. A deep answer is evidence. A short answer at the top is your gut. If you give both and
they disagree, that gap is the most useful thing you can tell us. If you answer nothing else, answer the ★ questions. The tree follows a
tester's year, not the plugin's own table of contents, so it can find what the plugin left out.

**Q0 — Thinking of the twelve months behind you, would this plugin have changed what you did on the days that mattered, and where would it have left you alone?**  `() → yes/no + list of gaps`
▷

> **Compose Q0:** union of the gaps from Q1 to Q6; "yes" only if no ★ question ends in "it left me alone".

- **Q1 — When work arrives and nothing is built yet, what do you need and not have?**  `() → gaps before code`
  ▷
  - **Q1.1 ★ — Tell me about the last requirement that turned out to mean two things: who found out, when, and what did it cost?**
    ▷
  - **Q1.2 — The last time someone asked "how long will testing take?", what did you answer, and how wrong was it?**
    ▷
  - **Q1.3 — When did you last say a design could not be tested, and what did the developer do next?**
    ▷
  - **Q1.4 — What did you decide not to test last quarter, and does anyone else know?**
    ▷

  > **Compose Q1:** union of gaps; Q1.1 weighs double because it happened.

- **Q2 — On an ordinary day of building checks, what slows you down or fools you?**  `() → gaps while building`
  ▷
  - **Q2.1 ★ — Describe the last test you trusted that turned out to check nothing: how did you find out?**
    ▷
  - **Q2.2 — Which two parts of your system last passed alone and failed together, and how long did it take to find the place?**
    ▷
  - **Q2.3 — Where did your test data come from this morning, and who else was using it?**
    ▷
  - **Q2.4 — What have you stopped trying to automate, and what do you do instead?**
    ▷
  - **Q2.5 — If an AI wrote tests for you this month, which one would you have been embarrassed to merge?**
    ▷

  > **Compose Q2:** union; Q2.1 and Q2.2 weigh double.

- **Q3 — When something goes red or a customer complains, what happens in the first hour?**  `() → gaps under pressure`
  ▷
  - **Q3.1 ★ — Walk me through your last "it's just flaky": what was it really?**
    ▷
  - **Q3.2 — Tell me about a bug you could not reproduce: what finally cracked it, or is it still open?**
    ▷
  - **Q3.3 — During your last hotfix, which step did you skip, and did it bite?**
    ▷
  - **Q3.4 — Which of your bug reports came back "works as designed", and what did you do?**
    ▷

  > **Compose Q3:** union; Q3.1 weighs double.

- **Q4 — When someone has to decide whether to ship, what do they get from you?**  `() → gaps at the decision`
  ▷
  - **Q4.1 ★ — What exactly did you say or send before the last release you were nervous about?**
    ▷
  - **Q4.2 — When did real users or the business last try it before release, and what did they find that you had not?**
    ▷
  - **Q4.3 — When an auditor, a client or a lawyer last asked "show me you tested this", what did you show?**
    ▷
  - **Q4.4 — Which number about quality do your managers look at, and what has it made people do?**
    ▷

  > **Compose Q4:** union; Q4.1 weighs double.

- **Q5 — Which parts of your product need a kind of testing you are not the expert in?**  `() → gaps in breadth`
  ▷
  - **Q5.1 — What happened the last time the system was slow, and had any test hinted at it?**
    ▷
  - **Q5.2 — When did you last use your product with the keyboard only, or as a customer of another tenant?**
    ▷
  - **Q5.3 ★ — Tell me about the last upgrade of something you did not write: a framework, a cloud service, a packaged system. How did you decide it was safe?**
    ▷
  - **Q5.4 — Which feature of yours gives a different answer each time, and how do you know it is still good?**
    ▷

  > **Compose Q5:** union.

- **Q6 — What will make next year's testing easier than last year's?**  `() → gaps over time`
  ▷
  - **Q6.1 ★ — Which bug reached customers twice, in a different disguise?**
    ▷
  - **Q6.2 — When did you last delete tests, and how did you choose them?**
    ▷
  - **Q6.3 — A new tester or developer joins on Monday: what do they read, and what do you end up telling them anyway?**
    ▷
  - **Q6.4 — How much of last week went into keeping old tests alive, and who sees that cost?**
    ▷

  > **Compose Q6:** union; Q6.1 weighs double.

**What happens next:** your answers are placed in the slots in your words, composed upward by the rules shown, and every place where your
gut and your details disagree comes back to you as a question. The gaps become changes to the plugin.
