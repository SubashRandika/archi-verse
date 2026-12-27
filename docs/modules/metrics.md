# Module script: Metrics, "Marbles in a jar"

- **Status:** approved (2026-12-28) at Checkpoint 1, with all ten review items, Phase 7. Built in English and Sinhala.
- **Plan approved** 2026-12-27, with all eight decisions:
  - the story is a lemonade stand where a marble goes into a jar for each cup. The example is Mia's photo printing, where Kai orders 20 holiday pictures;
  - eight steps in three chapters, and two scenarios: "Two averages" (from step 4) and "A million jars" (from step 5);
  - two print servers, because adding things up needs more than one;
  - three kinds of metrics: counter, gauge and histogram. Prometheus summaries and newer histograms get one line;
  - one step about simple alarm rules. Alarms on the burn rate stay a pointer;
  - one-line pointers, not lessons, for Observability, Timeout Handling, Availability and Reliability, and Real User Monitoring;
  - a tryout on this computer only, with two small servers and made-up orders;
  - more words to search for: "counter", "gauge", "histogram", "percentiles", "time series" and "Grafana". And a fact check against five public pages, and the page from Google's SRE book that was saved for Observability.
- Style, as approved for every module: **Beginner** is written as if for a five-year-old, with an everyday example. **Advanced** gives the technical detail with a worked example.
- _(tried out)_ means checked here with **Node 22**: `.playwright-mcp/mt-tryout/`. The numbers are from two complete runs. If they differed, both are given.
- **Fact check done** (2026-12-27), against five public pages, and the page from Google's SRE book that was saved for Observability:
  - _(Prometheus)_: [Metric types](https://prometheus.io/docs/concepts/metric_types/), [Histograms and summaries](https://prometheus.io/docs/practices/histograms/), [Instrumentation](https://prometheus.io/docs/practices/instrumentation/) and [Query functions](https://prometheus.io/docs/prometheus/latest/querying/functions/);
  - _(OpenTelemetry)_: [Metrics Data Model](https://opentelemetry.io/docs/specs/otel/metrics/data-model/);
  - _(SRE book)_: [Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/).
- _(general)_ marks well-known practice without a saved source. _(worked out)_ marks plain arithmetic.

---

## Changes from the plan

- **None in the steps, scenarios, parts or wires.**
- **Corrected after reading the pages:**
  - "fewer than 10" is about all the time series of one metric, not about the values of one label;
  - e-mail addresses as a bad label aren't on the five pages, only users are. That part is now marked _(general)_;
  - the sentence about what a time series is comes from OpenTelemetry, not from Prometheus.
- **Added from the pages:**
  - how long it takes to count (12 to 17 nanoseconds in Java);
  - `increase` estimates at the edges, so it isn't always a whole number;
  - Prometheus recommends the newer histograms if your program can use them, and they always fit together;
  - jobs that finish quickly send their numbers;
  - Prometheus names the same three numbers as RED.

---

## Learning objectives

After this module, the learner can:

1. Say what a metric is good for, and what gets lost.
2. Read a counter, even after a restart.
3. Use a gauge, and know what it misses.
4. Measure times with a histogram instead of an average.
5. Choose labels that stay few.
6. Explain how numbers are collected, and what silence means.
7. Pick the few numbers that matter for a service.
8. Write an alarm rule that doesn't ring for every hiccup.

## The running example

| Thing        | Value (illustrative)                                                                    |
| ------------ | --------------------------------------------------------------------------------------- |
| The shop     | Mia prints photos. Two print servers share the work                                     |
| The order    | Kai orders 20 pictures from the holidays                                                |
| In the story | You've got a lemonade stand. Your aunt comes by regularly, and counts the marbles there |

## The scene

| Part           | Shape    | Label          | Role                                  |
| -------------- | -------- | -------------- | ------------------------------------- |
| Kai's page     | mobile   | Kai's page     | Orders pictures                       |
| Front door     | gateway  | Front door     | Shares the orders out                 |
| Print server 1 | service  | Print server 1 | Prints pictures, and counts           |
| Print server 2 | service  | Print server 2 | The same again                        |
| Metrics store  | database | Metrics store  | Fetches the numbers, and keeps them   |
| Mia's desk     | widget   | Mia's desk     | Shows the numbers, and rings the bell |

**Wires:** Kai's page → Front door; Front door → Print server 1 and Print server 2; Print server 1 and Print server 2 → Metrics store; Metrics store → Mia's desk. No wires cross.

**No engine change and no new shapes.**

---

## Chapter 1: Counting

### Step 1. How many?

**Scene:** the holidays are over, and everybody orders pictures (at the Front door: “everybody at once!”). Print server 1 writes a note about each order (amber, at Print server 1: “one note per order”). Mia only wants to know how many there were, and has to go through all the notes (amber, at Mia's desk: “counting 100,000 notes…”). So from now on, both servers simply count (at Print server 1: “one more ✓”; at Print server 2: “one more ✓”). The Metrics store only has to fetch the numbers (at the Metrics store: “just two numbers ✓”), and Mia knows straight away (at Mia's desk: “100,000 today ✓”).

#### Beginner

> You've got a lemonade stand. How many cups have you sold? You could draw a picture of everybody who comes: one with a hat, one with a dog, one with a very long beard. How nice! But in the evening, you have to count all the pictures. This is easier: for each cup, a marble goes into the jar. Clack! Only the beard, you can't see that in a marble.

> **Like in real life:** the turnstile at the swimming pool counts everybody who comes in. It doesn't ask for their names.

#### Advanced

> - **A metric is a number over time,** put together from many single events (OpenTelemetry).
> - **It hardly grows when more happens.** The notes about 100,000 orders were 11.8 MB. The numbers about them were 766 bytes for each visit _(tried out)_.
> - **Counting is cheap.** The program adds 1 in its memory. In Java, that takes 12 to 17 nanoseconds (Prometheus).
> - **What gets lost is the single case.** Why was Kai's order late? For that, you need a log or a trace _(general)_. See Logging and Observability.
> - **A time series** is one number with all its values, each with a time (OpenTelemetry).
> - **You have to decide beforehand.** A metric only counts what you've told it to count _(general)_.

> **Example:**
>
> ```text
> const orders = [
>   { by: "Kai", ok: true },
>   { by: "Ana", ok: true },
>   { by: "Ben", ok: false },
> ];
> const count = { all: 0, failed: 0 };
> orders.forEach((order) => {
>   count.all++;
>   if (!order.ok) count.failed++;
> });
>
> count; // { all: 3, failed: 1 }
> // whose order failed? It can't say
> ```

**Terms:** Metric · Event · Time series

### Step 2. The jar only gets fuller

**Scene:** Print server 1 counts its orders, and the Metrics store looks in regularly (at the Metrics store: “first 300, now 500”). So Mia can see how much is going on (at Mia's desk: “200 more ✓”). Then Print server 1 starts again, and its number does, too (amber, at Print server 1: “restarted: back to 0”). At the next visit, the number's smaller than before (amber, at the Metrics store: “80? It was 500!”), and Mia's a bit puzzled (red, at Mia's desk: “minus 420 orders?! ✗”). But this number can only grow. If it's smaller, it must have started again (at the Metrics store: “a new jar: plus 80 ✓”). Now it's right again (at Mia's desk: “80 more ✓”).

#### Beginner

> Every quarter of an hour, your aunt comes to look at the jar. 30 marbles. Next time, 50. So you've sold 20 cups! The time after that, only 8. Huh? Did somebody bring back 42 cups of lemonade? Yuck, no! The dog knocked the jar over, and you started again with an empty one. So 8 new cups.

> **Like in real life:** the number of kilometres in the car only ever goes up. You look at it before the trip and after it, and then you know how far it was.

#### Advanced

> - **A counter only goes up,** or back to zero when the program starts again (Prometheus).
> - **The number itself says little.** What's interesting is how fast it grows: the rate, such as orders per second (Prometheus).
> - **A restart is noticed.** If the value's smaller than before, it started again. `rate` and `increase` in Prometheus take care of that (Prometheus).
> - **A little gets lost all the same.** The counter stood at 300, 500, 80 and 180. The last minus the first is −120. With the restart taken care of, it's 380. Really, it was 405, because the 25 orders just before the restart were never fetched _(tried out)_.
> - **So don't write bills with it.** What `increase` says is partly an estimate, too, and not always a whole number (Prometheus). Exact amounts belong in the database _(general)_.
> - **With several servers, work out the rate first, and then add up.** Otherwise, nobody notices when one of them starts again (Prometheus).

> **Example:**
>
> ```text
> const seen = [300, 500, 80, 180];
> const growth = (a, b) =>
>   b < a ? b : b - a;
>
> seen.at(-1) - seen[0]; // -120
> seen.slice(1).reduce((sum, now, i) =>
>   sum + growth(seen[i], now), 0);
> // 380 = 200 + 80 + 100
> ```

**Terms:** Counter · Rate · Counter reset

### Step 3. Up and down

**Scene:** at Print server 2, orders are waiting in line (at Print server 2: “3 waiting”). The Metrics store looks in, and writes that down (at the Metrics store: “right now: 3”). It's hardly gone when lots of orders come at once (amber, at Print server 2: “40 waiting!”), and Kai has to wait (amber, at Kai's page: “still printing…”). A moment later, it's over (at Print server 2: “0 waiting”). The Metrics store comes back, and sees nothing (at the Metrics store: “right now: 0”). So Mia doesn't know that anything happened (amber, at Mia's desk: “all quiet?”). From now on, Print server 2 remembers the longest line as well (at Print server 2: “longest line: 40 ✓”), and Mia sees the rush (at Mia's desk: “there was a rush ✓”).

#### Beginner

> How many children are waiting in line? Marbles are no good for that, because the children go away again. So your aunt counts heads: three. A quarter of an hour later: nobody. "Quiet today," she writes. But in between, the whole football team was there, and they were very, very thirsty!

> **Like in real life:** you look out of the window twice, and both times, it's dry. But the washing on the line is soaking wet.

#### Advanced

> - **A gauge can go up and down:** temperature, memory in use, the length of a line (Prometheus).
> - **It's a snapshot.** A line of 40 came up for 0.2 seconds, 25 and 26 times in half a minute. With a visit every 2 seconds, 3 and 0 of 15 visits saw one _(tried out)_.
> - **Remember the longest line** since the last visit. Then all 15 visits knew about it _(tried out)_. If several visitors come, keep it for a fixed time instead, or the first one takes it away from the others _(general)_.
> - **Or use a counter as well,** and count everybody who had to wait. A counter misses nothing between two visits _(general)_.
> - **`rate` is for counters.** For a gauge, it takes each step down for a restart (Prometheus).
> - **Think before you add up.** Two lines make one long line. Two temperatures don't make a hotter one _(general)_.

> **Example:**
>
> ```text
> const line = [3, 40, 9, 0, 0, 2, 40];
> // a visit at every fourth value
> const seen = line.filter(
>   (_, i) => i % 4 === 0);
>
> Math.max(...seen); // 3
> Math.max(...line); // 40
> ```

**Terms:** Gauge · Snapshot · Peak

---

## Chapter 2: Measuring well

### Step 4. How long does it take?

**Scene:** Kai's pictures are taking ages (amber, at Kai's page: “still printing…”). Mia looks at the average, and that's fine (at Mia's desk: “average: 0.14 s”). But at Print server 2, some orders take much longer (amber, at Print server 2: “this one: 2 s”). They're hidden behind all the quick ones (amber, at Mia's desk: “so who’s waiting?”). So both servers now sort the times into boxes (at Print server 1: “quick, medium, slow ✓”; at Print server 2: “quick, medium, slow ✓”). The Metrics store fetches how many are in each box (at the Metrics store: “slow: 6 in 100”), and now Mia can see them, too (at Mia's desk: “there they are ✓”).

#### Beginner

> How long do the children have to wait? You put out three jars: "quick", "all right" and "ages". After each cup, a marble goes into the right one. In the evening, "quick" is nearly full. But there are six marbles in "ages"! With one number for everybody, nobody would have noticed. Except for six very thirsty children.

> **Like in real life:** two people and one pizza. On average, each of them had half of it. But one had the whole pizza, and the other one's still hungry.

#### Advanced

> - **A histogram counts into boxes,** called buckets: how many took at most 0.1 seconds, how many at most 0.5, and so on (Prometheus).
> - **The average hides the slow ones.** Of 10,000 orders, 6 in 100 were slow. The average was 144 and 148 ms, and the one in the middle took 52 ms. But 95 in 100 were only finished after 1.2 seconds _(tried out)_. For percentiles, see Timeout Handling.
> - **A percentile from boxes is an estimate.** It can be off by as much as the box is wide (Prometheus). Really, 99 in 100 were finished after 1,957 and 1,977 ms. The boxes said 2,247 and 2,255 _(tried out)_.
> - **Put an edge where your goal is.** If "at most half a second" is your goal, you need a box that ends there. Then the share is exact (Prometheus): 93.75% and 93.40%, just like in the full list _(tried out)_.
> - **In Prometheus, each box also contains the smaller ones.** Its edge is in the label `le`, for "less than or equal" (Prometheus).
> - **There are other kinds:** summaries work out the percentile in the program itself, and newer ("native") histograms choose their boxes by themselves. If your program can use those, Prometheus recommends them (Prometheus).

> **Example:**
>
> ```text
> const times =
>   [40, 60, 90, 300, 2100];
> const edges = [100, 500, 2500];
> const boxes = edges.map((edge) =>
>   times.filter((t) => t <= edge)
>     .length);
>
> boxes;                   // [3, 4, 5]
> boxes[1] / times.length; // 0.8
> // 80% took at most half a second
> times.reduce((a, b) => a + b) / 5;
> // 518, the average. Nobody took that
> ```

**Terms:** Histogram · Bucket · Percentile

### Step 5. A jar for each kind

**Scene:** some orders go wrong (amber, at the Metrics store: “3 in 100 fail”). But which ones? One single number can't say (amber, at Mia's desk: “which ones?”). So both servers now count each kind on its own (at Print server 1: “photos, posters ✓”; at Print server 2: “photos, posters ✓”). That's only a few more numbers (at the Metrics store: “8 numbers, not 1 ✓”), and Mia sees at once what's wrong (at Mia's desk: “only the posters ✓”). There's new paper for the big printer, and Kai's poster turns out well (at Kai's page: “my poster’s here ✓”).

#### Beginner

> Three children say "yuck!" today. Which lemonade was it? There's lemon, and there's raspberry, but you've only got one jar for "yuck". So you put out more jars: "lemon, yum", "lemon, yuck", "raspberry, yum" and "raspberry, yuck". In the evening, you know: it's the raspberry! Somebody took the salt instead of the sugar.

> **Like in real life:** in the kitchen drawer, there's a place for forks, one for knives, and one for spoons.

#### Advanced

> - **A label is a name with a value,** such as `kind="poster"`. Each combination of labels is a time series of its own (Prometheus).
> - **They multiply:** 2 servers × 2 kinds × 2 results make 8 numbers _(worked out)_.
> - **Good labels have few values:** the kind, the result, the server, or a route such as `/orders/{id}` _(general)_.
> - **Bad ones never stop:** customer numbers (Prometheus), e-mail addresses, or anything that somebody typed in _(general)_. See the scenario "A million jars".
> - **You can always add up,** by leaving out a label. The other way round doesn't work: from one number for all, nobody can work out the kinds _(general)_.
> - **Start at 0.** If a number only appears with the first failure, it's missing until then, and that's hard to work with (Prometheus).

> **Example:**
>
> ```text
> const jars = {};
> const count = (kind, result) => {
>   const jar = `${kind}, ${result}`;
>   jars[jar] = (jars[jar] ?? 0) + 1;
> };
> count("photo", "ok");
> count("photo", "ok");
> count("poster", "failed");
>
> jars["poster, failed"]; // 1
> Object.keys(jars).length; // 2
> // "photo, failed" is missing, not 0
> ```

**Terms:** Label · Time series · Route template

### Step 6. Somebody comes and counts

**Scene:** the Metrics store goes round regularly (at the Metrics store: “every 15 seconds”), and both servers show their numbers (at Print server 1: “here you are ✓”; at Print server 2: “here you are ✓”). Then Print server 2 breaks (red, at Print server 2: “switched off ✗”). At the next visit, nobody answers there (red, at the Metrics store: “server 2: no answer ✗”). That isn't a zero, that's news (red, at Mia's desk: “server 2 is silent ✗”). Mia switches it on again (at Print server 2: “back again ✓”), and at the next visit, both of them answer (at the Metrics store: “both answered ✓”).

#### Beginner

> There are lots of lemonade stands in your street, and your aunt goes round all of them: "Show me your jars!" You don't have to go anywhere. But at the twins' stand, nobody's there. No jars, no twins, only a sun hat. Does your aunt write down "0 cups"? No! She writes "Nobody there!", and goes to look for them.

> **Like in real life:** Grandpa rings every Sunday. If nobody answers, he doesn't think, "So nothing's happened." He rings the neighbours.

#### Advanced

> - **Fetching:** the program shows its numbers at an address such as `/metrics`, and Prometheus comes by regularly. That's called scraping _(general)_.
> - **Sending** works, too. Programs with OpenTelemetry often send their numbers to a collector _(general)_.
> - **Silence is news.** If a server doesn't answer, Prometheus writes down `up` = 0 for it _(general)_.
> - **"No errors" and "no answer" look alike.** An alarm for "more than 10 errors" stays quiet when the server's gone. So silence needs an alarm of its own _(general)_.
> - **How often?** Every 15 seconds makes 5,760 values a day for each time series _(worked out)_. More often shows more, and costs more (SRE book).
> - **Some can't be visited:** a job that's finished after two seconds sends its numbers itself (Prometheus). So does a page in Kai's browser _(general)_. For pages, that's called Real User Monitoring.

> **Example:**
>
> ```text
> const visits = [
>   { errors: 0 }, { errors: 0 },
>   null ];
>
> const wrong = visits.map(
>   (v) => v?.errors ?? 0);
> wrong; // [0, 0, 0], so all is well?
>
> const right = visits.map(
>   (v) => v ? v.errors : "silent");
> right; // [0, 0, "silent"]
> ```

**Terms:** Scraping · Scrape interval · Real User Monitoring

---

## Chapter 3: Using the numbers

### Step 7. Which ones should I look at?

**Scene:** Mia has a chart for everything (amber, at Mia's desk: “97 charts…”). Kai's order goes wrong (red, at Kai's page: “order failed ✗”), and Mia doesn't know where to look (amber, at Mia's desk: “which one is it?”). So Mia tidies up, and only asks four questions. How many orders are there, and how long do they take? The Front door knows that (at the Front door: “20 a second, 0.1 s”). How many go wrong, and how full is it? The servers know that (red, at Print server 1: “1 in 5 fails ✗”; at Print server 2: “half full, all well ✓”). Now one look is enough (at Mia's desk: “server 1! ✓”), and soon Kai has the pictures (at Kai's page: “my pictures ✓”).

#### Beginner

> Your aunt has counted everything: cups, spoons, clouds, dogs, and how often you've yawned. Now Mum asks, "So, is the stand going well?" Er... Just a moment... Only four things really matter. How many cups? How long do people wait? How many said "yuck"? And how much lemonade is left?

> **Like in real life:** in front of the driver, there's the speed, the petrol, and a few little lamps. Not one lamp for each screw in the car.

#### Advanced

> - **The four golden signals:** how long it takes, how much is going on, how many errors there are, and how full it is (SRE book). See Observability.
> - **RED is the short form for services:** rate, errors, duration _(general)_. Prometheus names the same three for everything where somebody's waiting for an answer (Prometheus).
> - **USE is for things that can get full,** such as disks and processors: utilization, saturation, errors _(general)_.
> - **Measure the time of failed orders separately.** A quick error makes the times look better than they are (SRE book).
> - **From big to small:** at the top is what customers feel. The details come below, for when something's wrong _(general)_.
> - **Nobody should have to stare at charts** and wait for something to happen (SRE book). That's what alarms are for.

> **Example:**
>
> ```text
> const orders = [ // in 2 seconds
>   { ms: 90, ok: true },
>   { ms: 110, ok: true },
>   { ms: 100, ok: true },
>   { ms: 4, ok: false },
> ];
> const good = orders.filter(
>   (order) => order.ok);
>
> orders.length / 2; // rate: 2
> 1 - good.length / 4; // errors: 0.25
> good.map((o) => o.ms).sort(
>   (a, b) => a - b)[1]; // 100 ms
> ```

**Terms:** RED method · USE method · Dashboard

### Step 8. When should it ring?

**Scene:** it's the middle of the night, and there are only two orders. One of them fails, and it rings at once (red, at Mia's desk: “alarm: half fail! ✗”). Mia jumps out of bed, but it was only one hiccup (amber, at Mia's desk: “just one order…”). So there's a new rule now: it has to last (at the Metrics store: “over 5%, for 5 minutes ✓”). At the next hiccup (amber, at Print server 1: “one hiccup”), nothing rings (at Mia's desk: “zzz… ✓”). But then something's really broken (red, at Print server 2: “1 in 5 fails ✗”). After five minutes, it rings, and this time for a good reason (red, at Mia's desk: “alarm: 1 in 5 fails ✗”). Soon it's repaired (at Print server 2: “repaired ✓”).

#### Beginner

> Your little brother's looking after the stand. "Shout if something's wrong!" you say. "HEEELP! A wasp!" You run. It's gone. "HEEELP! A cloud!" You run again. After the fifth time, you don't run any more. So there's a new rule: only shout if it's still wrong after you've counted to a hundred. And only if I can do something about it!

> **Like in real life:** the neighbours' car alarm goes off in every gust of wind. By now, nobody even looks out of the window.

#### Advanced

> - **A good rule has three parts:** what, how much and how long. "More than 5% of the orders fail, for 5 minutes" _(general)_.
> - **When little is going on, one hiccup is a lot.** With 20 orders a minute, a rule without a waiting time rang 2 and 8 times in one day for nothing. With 5 minutes of waiting, it never did _(tried out)_.
> - **But waiting costs time.** Real trouble was reported after 5 and 10 minutes instead of 1 _(tried out)_.
> - **Look at a longer stretch.** With the average of 5 minutes, and 3 minutes of waiting, it rang after 4 minutes, and never for nothing _(tried out)_.
> - **Only ring for something that somebody has to do now** (SRE book). If it rings too often, people stop listening (SRE book).
> - **With a goal, it gets even better:** ring when the error budget is running out too fast _(general)_. See Availability and Reliability.

> **Example:**
>
> ```text
> // the share that fails, each minute
> const share =
>   [0, 0.5, 0, 0, 0.2, 0.2, 0.2];
> const ringsAt = (minutes) => {
>   let bad = 0;
>   return share.findIndex((s) => {
>     bad = s > 0.05 ? bad + 1 : 0;
>     return bad === minutes;
>   });
> };
>
> ringsAt(1); // 1, for a hiccup
> ringsAt(3); // 6, for the real thing
> ```

**Terms:** Alert rule · Threshold · False alarm

---

## Scenarios

### Two averages (branches from step 4)

This scenario has two steps.

1. **The middle of two numbers.**
   - _Scene:_ each server works out by itself how long 95 in 100 orders take at most (at Print server 1: “95 in 100: 0.08 s”; amber, at Print server 2: “95 in 100: 1.9 s”). The Metrics store simply takes the middle (amber, at the Metrics store: “the middle: 1 s”), and Mia gets a fright (red, at Mia's desk: “a whole second?! ✗”). But Kai has had the pictures for ages, like nearly everybody else (at Kai's page: “quick as always ✓”).
   - _Beginner:_ At your stand, there were 90 children, and nearly all of them got their lemonade straight away. At the twins' stand, there were only 10, and they waited for ages. Your aunt takes the middle: "In this street, you wait for half an age." But nobody did! And most of them didn't wait at all.
   - _Advanced:_ **You can't take the average of percentiles** (Prometheus). The result doesn't mean anything. **How wrong was it?** Server 1 had 9,000 orders, and server 2 had 1,000. Their values were 78 ms, and 1,938 and 1,974. The average is about 1,010 ms, but really, 95 in 100 were finished after 79 ms _(tried out)_. **It forgets how many there were.** A server with 10 orders counts as much as one with 10,000 _(general)_. **Percentages have the same problem:** on average, 15% took more than half a second. Really, it was 3.9% _(tried out)_. **It can also look too good,** when the busy server is the slow one _(general)_. **The same goes for time:** the average of 24 values for an hour each isn't the value for the day _(general)_.
   - _Example:_

     ```text
     const one = { slow: 90, all: 9000 };
     const two = { slow: 300, all: 1000 };

     const share = (s) => s.slow / s.all;
     const wrong =
       (share(one) + share(two)) / 2;
     const right = share({
       slow: one.slow + two.slow,
       all: one.all + two.all });

     wrong; // 0.155, so 15.5%
     right; // 0.039, so 3.9%
     ```

   - _Everyday example:_ one foot in ice water, and the other one in hot soup. On average, that's nice and warm.
   - _Terms:_ Percentile · Weighted average

2. **All the boxes together.**
   - _Scene:_ now both servers hand over their boxes instead (at Print server 1: “here are my boxes ✓”; at Print server 2: “here are my boxes ✓”). The boxes are the same size, so the Metrics store can put them together (at the Metrics store: “all in one ✓”). Mia sees how it really is (at Mia's desk: “really 0.1 s ✓”). And because each box says where it comes from, it's easy to find the slow ones, too (amber, at Print server 2: “the slow ones? Me!”).
   - _Beginner:_ Your aunt doesn't take the middle any more. She tips your "quick" jar and the twins' "quick" jar into one big jar. Then the "all right" jars, and then the "ages" jars. Now there are three big jars for the whole street, and she can simply look.
   - _Advanced:_ **You can add up boxes,** because they only contain how many there were (Prometheus). **The edges have to be the same** on all the servers, or they don't fit together. The newer histograms always do (Prometheus). **From the added boxes,** it was 99 ms. Really, it was 79 _(tried out)_. That's an estimate, but not nonsense. **Keep the server as a label.** Then you can look at all of them together, or at one on its own _(general)_. **Percentages:** add up the slow ones, add up all of them, and only then divide _(general)_. **A summary can't do that,** because it only hands over the finished percentile (Prometheus).
   - _Example:_

     ```text
     //            quick  medium  slow
     const one = [ 8900,   10,    90 ];
     const two = [  650,   50,   300 ];
     const both = one.map(
       (n, i) => n + two[i]);

     both; // [9550, 60, 390]
     both[0] / 10000; // 0.955
     // more than 95 in 100 were quick
     ```

   - _Everyday example:_ if you want to know how much pocket money you've got together, you tip out both money boxes. You don't guess the middle.
   - _Terms:_ Aggregation · Bucket

### A million jars (branches from step 5)

This scenario has two steps.

1. **One for everybody.**
   - _Scene:_ Mia would like to know even more (at Mia's desk: “who orders what?”). So both servers now count each customer separately (amber, at Print server 1: “a jar per customer”; amber, at Print server 2: “a jar per customer”). At each visit, the Metrics store has more to carry (amber, at the Metrics store: “1,000,000 numbers…”), until it can't take any more (red, at the Metrics store: “out of memory ✗”). Now Mia doesn't know who orders what, and doesn't know anything else, either (red, at Mia's desk: “no numbers at all ✗”).
   - _Beginner:_ Every child gets a jar with a name on it. One for Ana, one for Ben, one for Zoe. At lunchtime, the whole garden's full of jars, and in each of them, there's one marble. You can't get through to the lemonade any more. And how many cups was it? Nobody has the faintest idea.
   - _Advanced:_ **Each new value makes a new time series,** and each one costs memory, computing time, disk space and network (Prometheus). How many there are is called cardinality. **How much room?** In a very simple program, 100,000 took 26 MB, and a million took 154 MB. Each visit then had to carry 45 MB _(tried out)_. **It hits both sides:** the program has to keep all of them, and so does the store _(general)_. **It often comes in quietly:** addresses with a number in them, texts of errors, or exact browser versions _(general)_. **From outside, too:** if somebody makes up addresses, and each one becomes a label, they fill up your memory _(general)_. **And it's private.** Names and e-mail addresses don't belong in metrics _(general)_.
   - _Example:_

     ```text
     const servers = 2, kinds = 2;
     const results = 2;
     const customers = 1_000_000;

     servers * kinds * results; // 8
     servers * kinds * results
       * customers;
     // 8000000 time series
     ```

   - _Everyday example:_ a drawer with a place of its own for each single spoon. It'd be as long as the street.
   - _Terms:_ Cardinality · Time series

2. **Back to a few.**
   - _Scene:_ both servers take the names off again (at Print server 1: “only the kind ✓”; at Print server 2: “only the kind ✓”). The Front door does something similar, and counts all orders under one address (at the Front door: “/orders/{id} ✓”). The Metrics store has room again (at the Metrics store: “back to 8 numbers ✓”). And if Mia wants to know something about Kai's order, there's a better place for that (at Mia's desk: “for Kai: see the log ✓”).
   - _Beginner:_ The jars with the names go back to the kitchen. There's "lemon", there's "raspberry", and there's one for "something else". And who had what? If you really want to know that, write it in your diary.
   - _Advanced:_ **Few values, and all known beforehand.** That's a good label _(general)_. As a rule of thumb, most metrics should have fewer than 10 time series. If it could be more than 100, look for another way (Prometheus). **Numbers out of addresses:** `/orders/42` becomes `/orders/{id}` _(general)_. **One jar for the rest.** Everything that you don't know goes under "other" _(general)_. **Set a limit.** Then the store refuses a program that suddenly sends too many _(general)_. **Single cases belong in logs and traces** _(general)_. An exemplar connects the two: next to the number, there's the trace ID of one example (OpenTelemetry). **Look now and then** which metric has the most time series _(general)_.
   - _Example:_

     ```text
     const known = ["photo", "poster"];
     const kind = (k) =>
       known.includes(k) ? k : "other";
     const route = (path) =>
       path.replace(/\d+/g, "{id}");

     kind("poster"); // poster
     kind("mug");    // other
     route("/orders/42"); // /orders/{id}
     route("/orders/9001"); // the same
     ```

   - _Everyday example:_ there's one hook for jackets, one for bags, and a basket for everything else.
   - _Terms:_ Cardinality · Route template · Exemplar

---

## Components

### Kai's page (mobile)

- **Purpose:**
  - _Beginner:_ somebody who's thirsty, and wants a cup of lemonade.
  - _Advanced:_ orders pictures. What Kai feels here is what the numbers are supposed to show: did it work, and how long did it take?
- **Technologies:** HTML, CSS and JavaScript; the `web-vitals` library.

### Front door (gateway)

- **Purpose:**
  - _Beginner:_ shows everybody to a stand where there's room.
  - _Advanced:_ shares the orders out between the servers. It sees every order, so it's a good place to count them and to measure the time.
- **Technologies:** NGINX; Envoy; an API gateway.

### Print server 1 (service)

- **Purpose:**
  - _Beginner:_ your lemonade stand, with the jars next to it.
  - _Advanced:_ prints pictures, and keeps its own counters, gauges and histograms in memory. It shows them to whoever asks.
- **Technologies:** Node.js; `prom-client`; OpenTelemetry.

### Print server 2 (service)

- **Purpose:**
  - _Beginner:_ the twins' stand, a bit further along the street.
  - _Advanced:_ does the same work as Print server 1, but counts on its own. Only the store puts the two together.
- **Technologies:** Node.js; `prom-client`; OpenTelemetry.

### Metrics store (database)

- **Purpose:**
  - _Beginner:_ your aunt, who goes round all the stands and writes down the numbers.
  - _Advanced:_ fetches the numbers from all the servers, keeps them with their times, works out rates and percentiles, and checks the alarm rules.
- **Technologies:** Prometheus; Grafana Mimir; a cloud's monitoring service.

### Mia's desk (widget)

- **Purpose:**
  - _Beginner:_ a big sheet of paper with all the numbers, and a bell next to it.
  - _Advanced:_ shows a few charts that say how the shop is doing, and rings when a rule says so.
- **Technologies:** Grafana; Alertmanager; PagerDuty.

## Glossary (all terms used above)

Metric · Event · Time series · Counter · Rate · Counter reset · Gauge · Snapshot · Peak · Histogram · Bucket · Percentile · Label · Route template · Scraping · Scrape interval · Real User Monitoring · RED method · USE method · Dashboard · Alert rule · Threshold · False alarm · Weighted average · Aggregation · Cardinality · Exemplar

## Measured (Node 22, 2026-12-27)

| What                                                                     | What happened, in run 1 and run 2                       |
| ------------------------------------------------------------------------ | ------------------------------------------------------- |
| Notes about 100,000 orders, and the numbers about them for one visit     | 11.8 MB and 766 bytes                                   |
| 10,000 orders, 6 in 100 slow: average, and the one in the middle         | 144 and 148 ms; 52 ms both times                        |
| The same: 95 in 100 and 99 in 100, from the full list                    | 1,162 and 1,208 ms; 1,957 and 1,977 ms                  |
| The same, estimated from seven boxes                                     | 1,233 and 1,275 ms; 2,247 and 2,255 ms                  |
| Share of at most half a second, from the full list and from the boxes    | 93.75% and 93.40%, the same in both                     |
| Two servers with 9,000 and 1,000 orders: 95 in 100, each                 | 78 ms both times; 1,938 and 1,974 ms                    |
| The average of the two, the real value, and from the added boxes         | 1,008 and 1,026 ms; 79 ms; 99 ms                        |
| More than half a second: average of the two shares, and really           | 14.9% and 15.1%; 3.9%                                   |
| Memory for 100,000 and 1,000,000 time series                             | 25.6 and 26.3 MB; 154.6 and 153.8 MB                    |
| How much each visit has to carry then                                    | 4.5 MB; 45.1 MB                                         |
| A line of 40 for 0.2 s, with a visit every 2 s: visits that saw it       | 3 of 15 (25 times a line) and 0 of 15 (26 times a line) |
| Visits that knew the longest line since the last visit                   | 15 of 15, both times                                    |
| Counter at four visits, with a restart in between                        | 300, 500, 80, 180                                       |
| Last minus first, with the restart taken care of, and really             | −120, 380, 405                                          |
| 20 orders a minute, over 5%: rings for nothing in a day, without waiting | 2 and 8; the real one after 1 minute                    |
| The same, if it has to last for 5 minutes                                | none; the real one after 5 and 10 minutes               |
| The same, average of 5 minutes, for 3 minutes                            | none; the real one after 4 minutes, both times          |
| 1,000 orders a minute, with each of the three rules                      | none; the real one after 1, 5 and 4 minutes             |

**How it was measured:** small programs on this computer. The visits, the lines and the restart used real servers and real waiting. The times, the days with alarms and the customers were made up by a random generator: normally, 0.5% of the orders failed, and for 20 minutes, 20% did. The memory was measured in a plain JavaScript `Map`. Prometheus wasn't installed, and needs a different amount.

## Review

1. **Sources.** All five pages have been read. Three things were corrected, and five were added. They're listed under "Changes from the plan". _Recommended._

2. **Many bullets are still marked _(general)_.** The address `/metrics`, the value `up`, the names RED and USE, and the alarm rules aren't on the pages that were read. _Recommended._ Alternative: more pages, for one more approval.

3. **The lesson leans on Prometheus,** because its words are used nearly everywhere. The text says so when something only holds there. _Recommended._

4. **The labels in the scene are rounded,** such as "0.14 s" and "1.9 s". The exact numbers are in the Advanced text and in the table. _Recommended._

5. **"95 in 100" instead of "p95"** in the scene and for beginners. The word percentile is in the Advanced text and the glossary. _Recommended._

6. **The memory test is a plain `Map`,** not a real metrics store. It shows how it grows, not how much your store needs. _Recommended._

7. **5%, 5 minutes and 15 seconds are examples,** not advice. _Recommended._

8. **Step 7 names three lists of signals:** golden signals, RED and USE. The scene only uses the four questions. _Recommended._

9. **Boundaries:** Timeout Handling has percentiles, Observability has golden signals, and Availability and Reliability has goals and burn rates. Distributed Tracing comes next. Real User Monitoring and Core Web Vitals will come later. _Recommended._

10. **Not covered** (one line at most, or not at all): the query language PromQL, setting up Prometheus or Grafana, keeping numbers for years, prices, statistics about customers, and forecasts. _Recommended._
