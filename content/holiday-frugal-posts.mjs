function cover(name, alt) {
  return { src: `/assets/blog/${name}.webp`, thumbnail: `/assets/blog/${name}-600.webp`, width: 1200, height: 800, alt };
}

export const holidayFrugalPosts = [
  {
    slug: 'christmas-photo-gifts',
    title: 'A Christmas Gift Budget for Six Envelopes of Family Photos',
    description: 'Turn a camera roll into six personal Christmas gifts. Work out printing and postage, choose a mailing day and track the gift money in Frugal.',
    breadcrumb: 'Christmas photo gifts', published: '2026-11-29',
    visual: cover('christmas-photo-gifts', 'Hands sorting seaside photo prints beside a cream envelope, ribbon and a sprig of evergreen'),
    intro: 'The photograph Nina’s grandfather asks for is crooked. Half the picnic table is out of frame, but his sister is laughing so hard she has put her face in her hands. Nobody posed. Nina finds the original on her phone and realizes she already has the beginnings of six Christmas presents.',
    body: `<p>In this fictional family, each household gets three prints and a short letter. Nina wants the envelopes ready before her last shift ahead of Christmas. The prices below are her sample figures. Check your print shop and postal service for the sizes, rates and holiday dates that apply where you live.</p>
      <section><h2>Give each envelope a reader</h2>
      <p>Write six names on scraps of paper and put them on the table. Under each, finish the sentence “You’ll remember when…” For her brother, Nina chooses the picture of the tent they pitched backward. For her aunt, it’s a quiet picture of the beach the morning after the whole family went home. Knowing who will open an envelope makes sorting hundreds of photos a much smaller job.</p>
      <p>Make one folder for the final selections. Order a single test print if you’re unsure how the pictures will crop. The part that matters in the picnic picture is right at the edge. Nina leaves a border so the printer keeps both her grandfather and his sister in the frame.</p></section>
      <section><h2>Count the gifts that actually need stamps</h2>
      <p>Nina will see two households on Christmas Eve. The other four envelopes need postage. She takes a filled sample to be weighed before committing to paper or ordering larger prints.</p>
      <div class="paper-table"><table><caption>Nina’s six-envelope Christmas budget</caption><thead><tr><th scope="col">Item</th><th scope="col">Calculation</th><th scope="col">Amount</th></tr></thead><tbody>
      <tr><th scope="row">Photo prints</th><td>18 at $0.50</td><td>$9</td></tr>
      <tr><th scope="row">Cards and envelopes</th><td>6 sets at $1.50</td><td>$9</td></tr>
      <tr><th scope="row">Postage</th><td>4 envelopes at $3</td><td>$12</td></tr>
      <tr><th scope="row">Total to set aside</th><td>6 gifts</td><td>$30</td></tr></tbody></table></div>
      <p>She has $12 in her gift envelope. Two contributions of $9 will cover the remaining $18. Printing comes first, so she keeps that first $9 available on the day she places the order. The date she needs the money is earlier than the date someone opens the present.</p></section>
      <section><h2>Leave an evening for the backs of the photos</h2>
      <p>Before packing anything, arrange the photos in six piles with the names you wrote earlier. On a separate slip, add the place, the year and one thing the camera missed. Nina writes that her grandfather had just told the punch line a second time because nobody heard it over the gulls. Her aunt can repeat that story to someone who wasn’t there.</p>
      <p>If the sample envelope costs more to mail than expected, weigh it again with a lighter card. If it still costs too much, keep one favorite print in each mailed gift and put the other pictures in a shared album. Ask the recipients before sharing family photographs online.</p></section>
      <section><h2>Track the gift money in Frugal</h2>
      <p>Nina opens “Six Christmas envelopes” in <a href="/savings-goal-tracker/">Frugal</a>, the savings tracker we make at Moocsoft. She sets a $30 goal and records the $12 already set aside. When the next $9 reaches the envelope, she logs it. If she spends $9 at the printer that afternoon, she records that withdrawal too. Her balance is back to $12, and the receipt tells her the prints are already paid for.</p></section>`,
    promo: { heading: 'Give your Christmas gift fund a name in Frugal', description: 'Enter the amount you have for gifts today. Record what you add and what you spend so the next shop visit starts with a balance you recognize.' },
    closing: `<h2>Start with the photo everyone asks for</h2><p>Find it tonight, write down who ought to have a copy and check the price of one print. You can decide how many envelopes to fill after you’ve held the first picture in your hand.</p>`,
  },
  {
    slug: 'christmas-train-home',
    title: 'Saving for the Christmas Train Home, Door to Door',
    description: 'Price the whole Christmas journey, compare two departures and save toward the booking date. Follow a worked return-trip example in Frugal.',
    breadcrumb: 'Christmas train home', published: '2026-11-29',
    visual: cover('christmas-train-home', 'A red scarf and navy travel bag on a station bench beside a passenger train in winter'),
    intro: 'When Eli calls home about Christmas, his mother asks which train she should meet. The fare on his screen looks affordable. Then he remembers last year’s return journey, when he reached his own station after the final bus had left. This time he starts with both front doors.',
    body: `<p>Eli’s trip and fares are a fictional example. For your journey, look up both directions with the operator, including local connections, ticket conditions and the day you can actually book. A screenshot can help you compare options later. It can’t hold a fare.</p>
      <section><h2>Put the return journey on the same piece of paper</h2>
      <p>Draw four small boxes for the trip out and work backward from the time you want to arrive. Include getting to the station, the main train, the last leg and any waiting time. Repeat for the journey home. Eli can walk to his departure station, but the local bus at his family’s end runs less often in the evening. He checks when his mother can collect him before choosing a train.</p>
      <p>Under each departure, write down when you would be back at your own front door. Eli crosses out one late return because it leaves too little time to get to work the following morning. That saves him from spending a week trying to fund a ticket he can’t comfortably use.</p></section>
      <section><h2>Compare what each departure costs in full</h2>
      <div class="paper-table"><table><caption>Two ways home for Christmas in Eli’s example</caption><thead><tr><th scope="col">Return option</th><th scope="col">Rail tickets, both ways</th><th scope="col">Local travel, whole trip</th><th scope="col">Total</th></tr></thead><tbody>
      <tr><th scope="row">Early return with bus connection</th><td>$94</td><td>$12</td><td>$106</td></tr>
      <tr><th scope="row">Late return with a taxi</th><td>$82</td><td>$36</td><td>$118</td></tr></tbody></table></div>
      <p>The early return gives him a $12 smaller target. He writes $94 next to his booking date and $12 next to his travel date. Keeping the amounts separate helps him answer two different questions. Can he buy the ticket when he sees an acceptable fare? Will there still be money to get him home from the station?</p></section>
      <section><h2>Decide what to do if the fare moves</h2>
      <p>Eli has $46 saved. He can set aside $24 on each of his next two paydays. If the fare holds, he’ll have exactly $94 for the train, with one more $12 contribution due before departure. He asks his sister whether arriving a day earlier would work, so he already has another date to check if his preferred fare disappears.</p>
      <p>Suppose the rail tickets reach $104 before he books. With the same bus connections, the whole journey would cost $116, or $10 more than he planned. He compares the other date and asks whether he could move the visit to the weekend after Christmas. Either choice deserves a fresh look at return times before he pays.</p></section>
      <section><h2>Keep the last bus fare visible in Frugal</h2>
      <p>In <a href="/savings-goal-tracker/">Frugal</a>, Eli calls his goal “Christmas train and bus” and enters the full $106 target. After his two $24 contributions the balance shows $94. He buys the tickets at the original price and logs the $94 withdrawal. The balance is now zero, the tickets are in his inbox and his next real contribution is the $12 for local travel. He keeps the confirmation and bus times with his travel details.</p></section>`,
    promo: { heading: 'Save for your trip home with Frugal', description: 'Use a named travel goal for the fare and connections. Log your deposits and your ticket payment so you can see what is still set aside for the journey.' },
    closing: `<h2>Make one call before you book</h2><p>Send your arrival time to the person meeting you and check the return connection yourself. Eli’s mother asks him to take the earlier train so they can walk back past the Christmas lights. That detail settles the departure time more neatly than another evening comparing fares.</p>`,
  },
  {
    slug: 'new-years-eve-supper',
    title: 'How to Host New Year’s Eve Supper on a $48 Budget',
    description: 'Plan a four-person New Year’s Eve supper around one pot, price a pantry-first shopping list and use Frugal to track what is left for the final shop.',
    breadcrumb: 'New Year’s Eve supper', published: '2026-11-29',
    visual: cover('new-years-eve-supper', 'Bowls of bean stew and torn bread on a candlelit table beside a window on New Year’s Eve'),
    intro: 'Jo owns four deep bowls, one good pot and a table that fits against the wall until someone needs to sit at the far end. On December 31 she wants three friends around it. When one asks what to wear, Jo replies, “Something with sleeves you can roll up. You’re cutting the bread.”',
    body: `<p>Jo’s New Year’s goal is to invite friends over more often. This fictional supper is her first rehearsal. The $48 is what she can put toward the evening in this example. Start with your own headcount, cupboard and local prices before writing a menu.</p>
      <section><h2>Choose the dish that lets you sit down</h2>
      <p>Jo chooses smoky bean stew because she’s made it on a work night and knows which pot it fits. There’s bread for dunking, an orange cake from the bakery and sparkling apple juice for midnight. She asks her guests about dietary needs before she shops. Then she checks the cupboard for oil, spices and the baking tray she uses to warm the bread.</p>
      <p>Write the menu beside the equipment it needs. If two dishes want your only oven at the same time, change one while you’re still planning. For this supper, everything except the bread can be ready before the doorbell rings. A borrowed folding chair solves more of Jo’s hosting problem than decorations would.</p></section>
      <section><h2>Set the shopping list beside the $48</h2>
      <div class="paper-table"><table><caption>Jo’s shopping limits for four places</caption><thead><tr><th scope="col">What goes on the table</th><th scope="col">Allowance</th></tr></thead><tbody>
      <tr><th scope="row">Stew ingredients and toppings</th><td>$22</td></tr><tr><th scope="row">Two loaves of bread</th><td>$6</td></tr><tr><th scope="row">One cake to slice</th><td>$10</td></tr><tr><th scope="row">Drinks for the toast</th><td>$8</td></tr><tr><th scope="row">Unassigned</th><td>$2</td></tr></tbody></table></div>
      <p>That works out to $12 per place including the $2 cushion for the table as a whole. Jo already has $18 for the supper. She plans to put $10 aside on three December grocery days. Bulk packs can complicate the arithmetic. If she must buy a whole bag of onions, she puts the full bag price on this shopping list even though two onions will be left for January.</p></section>
      <section><h2>What changes when a fifth person says yes?</h2>
      <p>A friend’s sister will be in town. Jo checks the pot, finds a fifth chair and prices the extra food. Another tin of beans is $2 and an extra loaf is $3. She needs $5. The unassigned $2 covers part of it. She swaps the $10 cake for a $7 one that still cuts into five slices. The people, menu and quantities have changed, but the total is still $48.</p>
      <p>If a guest offers to bring something, agree on a specific item and quantity before shopping. “Could you bring enough apple juice for five small glasses?” gives both people an answer they can use. Jo keeps the drink money on her list until the friend confirms.</p></section>
      <section><h2>Use Frugal between the two shops</h2>
      <p>Jo records her $18 starting amount and three actual $10 contributions in <a href="/savings-goal-tracker/">Frugal</a>. When she pays $31 for the pantry items and drinks, she enters the withdrawal under “New Year’s Eve supper.” Her remaining balance is $17. At the bakery she can see exactly what is available for bread and cake. If she spends less, she can keep the difference for another dinner.</p></section>`,
    promo: { heading: 'Plan the money for your New Year’s table in Frugal', description: 'Track the cash you set aside for hosting and record each shop. Open the goal before the last bakery run to see what remains.' },
    closing: `<h2>Save the note that makes hosting easier next time</h2><p>After the last guest goes, Jo writes two things on the back of the menu. Five bowls fit around the table if the bread stays on the counter, and everyone asked for the stew again. Alongside the final cost, those details give her a head start on the January invitation.</p>`,
  },
  {
    slug: 'new-year-swim-lessons',
    title: 'A New Year Goal for Adult Swim Lessons, One Class at a Time',
    description: 'Budget for adult beginner swim lessons in January 2027. Compare a trial and a class block, include transport and keep the lesson fund in Frugal.',
    breadcrumb: 'New Year swim lessons', published: '2026-11-29',
    visual: cover('new-year-swim-lessons', 'Blue swimming goggles and a folded yellow towel on a bench overlooking indoor pool lanes'),
    intro: 'Every summer Ben takes the towels and reads by the lake while his friends swim. For 2027 he wants to join an adult beginner class. His first milestone is small enough to put on the calendar: find the changing room, meet the instructor and get into the pool for one Saturday lesson.',
    body: `<p>Ben and the pool prices in this story are fictional. Ask your own pool about beginner instruction, session times, entry fees and equipment. Ben learns three things from a phone call that he couldn’t tell from the picture of the pool.</p>
      <section><h2>Ask what the first Saturday really involves</h2>
      <p>The instructor meets beginners at reception. The pool has goggles to lend for the trial. The class ends fifteen minutes before Ben’s bus home, which would leave him little time to change. He checks the following bus and decides he can make a morning of it. Those answers give him a much clearer idea of whether he wants to commit to four Saturdays.</p>
      <p>For your own class, ask whether pool entry is included and whether the first lesson counts toward a later block. Check the cancellation or makeup policy before paying if your shifts can change. Write down the exact session you would miss if work called you in.</p></section>
      <section><h2>Put the trial and the class block side by side</h2>
      <div class="paper-table"><table><caption>Two ways Ben could start swimming in January</caption><thead><tr><th scope="col">Expense</th><th scope="col">One trial</th><th scope="col">Four-class block</th></tr></thead><tbody>
      <tr><th scope="row">Instruction and entry</th><td>$18</td><td>$64</td></tr><tr><th scope="row">Return bus rides</th><td>$4</td><td>$16</td></tr><tr><th scope="row">Goggles</th><td>Borrowed · $0</td><td>One pair · $12</td></tr><tr><th scope="row">Total to plan for</th><td>$22</td><td>$92</td></tr></tbody></table></div>
      <p>The trial is separate at this pool. Taking it and then buying the block would cost $114 for five visits in all. Ben owns swimwear and a towel already. He wants to try the Saturday timetable once before buying the goggles or reserving a month of lessons. Someone who already knows the class and can attend every session might choose the block immediately.</p></section>
      <section><h2>Give the trial its own finish line</h2>
      <p>Ben has $10 set aside. He needs $12 more to cover the trial and its bus rides, so he moves $6 into the lesson envelope on each of two paydays. With the $22 ready, he books the trial. Before he leaves home he puts the return fare in the pocket of his dry coat. On the way back he writes down how long the whole outing took, including the wait at the bus stop.</p>
      <p>Now he can decide what January looks like. If he chooses a later block, he’ll need another $92. Four contributions of $23 would cover it, provided the dates fall before the relevant payments. The pool wants the $64 class fee at booking. After three $23 contributions, he’d have $69 available, enough for that first payment. He checks that the last contribution will arrive before he needs the goggles and bus fare.</p></section>
      <section><h2>Give the next lesson a place in Frugal</h2>
      <p>Ben sets up “January swim trial” in <a href="/savings-goal-tracker/">Frugal</a> with a $22 target and logs the money as he puts it aside. After the class, he can look at the actual outlay before deciding on the block. For a later course he uses the amount still needed for that purchase. The $22 already spent on the trial has paid for a real morning in the pool.</p></section>`,
    promo: { heading: 'Save for your first lesson with Frugal', description: 'Name the class and set a target that includes getting there. Record the money you have set aside, then review the remaining amount before booking.' },
    closing: `<h2>Make the first call while the calendar is open</h2><p>Pick a class time and ask the pool what a first-time swimmer should bring. If you can picture leaving the house, arriving and getting home, you’ve learned something a price list alone can’t tell you. Ben’s favorite detail from the call is that the instructor will be waiting at reception. He knows where to start.</p>`,
  },
];
