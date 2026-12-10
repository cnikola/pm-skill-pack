# Rollout notes: Tallybook automatic payment reminders — FICTIONAL TEST FIXTURE (1-to-N, Assumption Designer input)

**The change:** automatic payment reminders. Tallybook emails the client 3 days before an invoice is due, on the due date, and 7 days after. Built to support the KR "failed-payment churn from 2.1% to 1.2% monthly" and to cut late payments for agencies. Launched to all Agency customers 6 weeks ago, off by default; next sprint we plan to switch it on by default.

**Usage so far (product analytics, 6 weeks):**
- 212 Agency accounts. 38 (18%) turned reminders on.
- Of those 38, 14 turned them off again within 2 weeks.
- Average days late on paid Agency invoices: 19 before launch, 18 now.

**Support tickets mentioning reminders (9 in 6 weeks), three examples:**
- "Can I change the wording? The default sounds like a debt collector. We have long relationships with these clients."
- "We already chase in our own way, I just need to see who owes what."
- "Turned it off. One of our biggest clients got a reminder for an invoice they'd already agreed to pay late."

**Five calls with Agency Ops Leads (notes by the PM):**
- O1 (12-person design agency): Chases every Friday from her own Gmail, with a personal note. Keeps a "who owes what" Google Sheet, updated from Tallybook every Friday morning. "Clients ignore robot emails. They answer me."
- O2 (8-person dev shop): The founder insists on chasing the big clients himself, by phone. The ops lead only chases the small ones. Never turned reminders on: "I'd have to ask him first."
- O3 (20-person marketing agency): Turned reminders on, then off after a client complained. Now exports overdue invoices to the sheet and splits them between account managers in Slack.
- O4 (5-person studio): Uses reminders and likes them, "but I still send my own email the day after, to soften it."
- O5 (15-person agency): Didn't know the feature existed.
