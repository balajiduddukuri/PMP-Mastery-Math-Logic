
import { Category, Formula, PracticeQuestion } from './types';

export const FORMULAS: Formula[] = [
  // --- 1. Basic EVM Variables ---
  { 
    id: 'ac', 
    category: Category.EVM, 
    name: 'Actual Cost (AC)', 
    formula: 'Sum of all costs spent to date', 
    description: 'The total monetary amount spent for work performed during a specific period.', 
    trigger: '"Money spent", "Costs incurred", "Invoices paid"',
    memoryTip: 'Think "Actual Cash" - what has physically left the bank account.',
    context: 'AC represents the reality of the spend. It has no ceiling and does not care about the budget or value earned.',
    examStrategy: 'AC is a backward-looking metric. The exam will often give you AC to test if you can calculate the Efficiency Index (CPI).',
    exampleScenario: 'You completed work worth $500, but the total bills from contractors and hardware vendors total $650. Your AC is $650.'
  },
  { 
    id: 'ev', 
    category: Category.EVM, 
    name: 'Earned Value (EV)', 
    formula: 'Actual % Complete × BAC', 
    description: 'The budgeted value of the work actually completed.', 
    trigger: '"Work accomplished", "Actually done"',
    memoryTip: 'EV is the "King". It is the value of the "meat" you have put on the table.',
    context: 'This is the most critical metric. It translates physical progress into a monetary value based on the original budget.',
    examStrategy: 'EV always comes first in variance (EV - X) and index (EV / X) calculations. Never start with PV or AC.',
    exampleScenario: 'Project budget is $10,000. You have completed 25% of the work. Your EV is $2,500, regardless of what you spent.'
  },
  { 
    id: 'pv', 
    category: Category.EVM, 
    name: 'Planned Value (PV)', 
    formula: 'Planned % Complete × BAC', 
    description: 'The authorized budget for work scheduled to be completed by a specific date.', 
    trigger: '"Should have been done", "Baseline value"',
    memoryTip: 'Think "Project Vision" - the value you *expected* to have created by now.',
    context: 'PV represents the "Time-Phased Budget". It is the anchor for measuring schedule performance.',
    examStrategy: 'The exam uses PV to test if you know you are behind. If PV > EV, you have accomplished less than planned.',
    exampleScenario: 'By the end of Month 3, your plan says you should have completed 30% of a $100k project. Your PV is $30k.'
  },
  { 
    id: 'bac', 
    category: Category.EVM, 
    name: 'Budget at Completion (BAC)', 
    formula: 'Sum of all budgets for the work', 
    description: 'The total authorized budget for the entire project.', 
    trigger: '"Total budget", "Original baseline"',
    memoryTip: 'The "Finish Line" - the total pot of money authorized for the scope.',
    context: 'BAC is the baseline. It only changes through a formal change request.',
    examStrategy: 'BAC is used as the target in many forecasting formulas (EAC, VAC, TCPI).',
    exampleScenario: 'The project charter and approved plan state the total cost will be $500,000. BAC = $500k.'
  },

  // --- 2. EVM Indices & Variances ---
  { 
    id: 'cv', 
    category: Category.EVM, 
    name: 'Cost Variance (CV)', 
    formula: 'CV = EV - AC', 
    description: 'Difference between the value earned and the cost spent.', 
    trigger: '"Over/Under budget?", "Budget status"',
    memoryTip: 'Variance = Subtraction. Bad is Negative. (E)verything (V)aries - (A)ctual (C)ost.',
    context: 'Positive CV = Under Budget. Negative CV = Over Budget.',
    examStrategy: 'A raw number that tells you the current financial gap. Often a precursor to a "what should the PM do" question.',
    exampleScenario: 'EV=$400, AC=$500. CV = -$100. You have lost $100 of value relative to spend.'
  },
  { 
    id: 'sv', 
    category: Category.EVM, 
    name: 'Schedule Variance (SV)', 
    formula: 'SV = EV - PV', 
    description: 'Difference between the value earned and the planned progress.', 
    trigger: '"Ahead/Behind schedule?", "Schedule status"',
    memoryTip: 'Variance = Subtraction. (E)very (V)acation - (P)lanned (V)alue.',
    context: 'Positive SV = Ahead. Negative SV = Behind. Note: SV becomes 0 at project end.',
    examStrategy: 'SV measures efficiency in dollars of work, not time duration. Does not tell you about the Critical Path.',
    exampleScenario: 'EV=$80, PV=$100. SV = -$20. You are behind by $20 worth of scheduled work.'
  },
  { 
    id: 'cpi', 
    category: Category.EVM, 
    name: 'Cost Performance Index (CPI)', 
    formula: 'CPI = EV / AC', 
    description: 'Measure of the cost efficiency of budgeted resources.', 
    trigger: '"Efficiency of spend", "Value per dollar"',
    memoryTip: 'Index = Division. > 1 is good. "I earn X for every $1 spent."',
    context: 'The most important EVM metric. Used for most accurate forecasting.',
    examStrategy: 'If CPI < 1, you are getting less than $1 of value for every $1 spent. Investigate root causes.',
    exampleScenario: 'CPI = 0.75. You are only getting 75 cents of work for every dollar you spend.'
  },
  { 
    id: 'spi', 
    category: Category.EVM, 
    name: 'Schedule Performance Index (SPI)', 
    formula: 'SPI = EV / PV', 
    description: 'Measure of schedule efficiency.', 
    trigger: '"Schedule efficiency", "Progress rate"',
    memoryTip: 'Index = Division. "I am working at X% of the planned rate."',
    context: 'Shows the rate of progress. Becomes 1.0 at project end regardless of delays.',
    examStrategy: 'A low SPI combined with a high CPI suggests "Crashing" (spending extra to save time) is a viable option.',
    exampleScenario: 'SPI = 1.2. The team is progressing 20% faster than the plan.'
  },

  // --- 3. Forecasting ---
  { 
    id: 'eac', 
    category: Category.EVM, 
    name: 'Estimate at Completion (EAC)', 
    formula: 'EAC = BAC / CPI', 
    description: 'Forecast of total project cost at completion based on current performance.', 
    trigger: '"Forecast at finish", "Current trends continue"',
    memoryTip: 'Take the finish line (BAC) and adjust by your current speed (CPI).',
    context: 'Provides the best estimate of final costs if the current efficiency is typical of future work.',
    examStrategy: 'This is the "Typical" forecast. Assume this unless the question says variances are anomalies.',
    exampleScenario: 'Budget=$1000, CPI=0.5. EAC = $2000. You will double your spend at this rate.'
  },
  { 
    id: 'etc', 
    category: Category.EVM, 
    name: 'Estimate to Completion (ETC)', 
    formula: 'ETC = EAC - AC', 
    description: 'Expected cost to finish all remaining work.', 
    trigger: '"Money needed to finish", "Remaining budget"',
    memoryTip: 'ETC = "End To Come" - the total forecast minus what we already paid.',
    context: 'Crucial for project funding. Tells the sponsor how much more money to put in the checkbook.',
    examStrategy: 'The exam might ask for ETC using a "New Estimate." That is simply a bottom-up estimate of what\'s left.',
    exampleScenario: 'EAC is $1,200, you spent $500. You need $700 more to finish.'
  },
  { 
    id: 'vac', 
    category: Category.EVM, 
    name: 'Variance at Completion (VAC)', 
    formula: 'VAC = BAC - EAC', 
    description: 'Projection of budget surplus or deficit at the end.', 
    trigger: '"Surplus/Deficit at finish", "Final variance forecast"',
    memoryTip: 'Will we be (V)ery (A)ngry or (C)alm? (Plan - Reality).',
    context: 'Negative VAC means you are over budget; positive means under.',
    examStrategy: 'This is a future-looking metric, unlike CV which is a "now" metric.',
    exampleScenario: 'BAC=$100, EAC=$110. VAC = -$10. You will be $10 over budget at finish.'
  },
  { 
    id: 'tcpi', 
    category: Category.EVM, 
    name: 'To-Complete Performance Index (TCPI)', 
    formula: 'TCPI = (BAC - EV) / (BAC - AC)', 
    description: 'The cost efficiency needed to finish within the original budget.', 
    trigger: '"Efficiency required to meet budget", "Performance to stay on target"',
    memoryTip: 'Work Left / Money Left. If > 1, you must work harder than the original plan.',
    context: 'Helps determine if the remaining budget is realistic. If TCPI > 1.1, the goal is often unattainable.',
    examStrategy: 'High TCPI is BAD. It means you must be very efficient to save a project that has already slipped.',
    exampleScenario: 'You have 60% of work left but only 40% of money. TCPI = 1.5. You must work at 150% efficiency.'
  },

  // --- 4. Schedule & PERT ---
  { 
    id: 'pert-beta', 
    category: Category.Schedule, 
    name: 'PERT - Beta Distribution', 
    formula: '(Optimistic + 4*Realistic + Pessimistic) / 6', 
    description: 'Weighted average duration used to increase accuracy.', 
    trigger: '"Weighted average", "Beta estimate"',
    memoryTip: 'The 4R anchor. 6 total units (1O, 4R, 1P).',
    context: 'Heavily weights the Realistic (Most Likely) estimate to reduce the impact of outliers.',
    examStrategy: 'The default PERT on the exam. Use this unless "Triangular" is specified.',
    exampleScenario: 'O=2, R=5, P=14. Te = (2 + 20 + 14) / 6 = 6 days.'
  },
  { 
    id: 'pert-tri', 
    category: Category.Schedule, 
    name: 'PERT - Triangular Distribution', 
    formula: '(Optimistic + Realistic + Pessimistic) / 3', 
    description: 'Simple average of three estimates.', 
    trigger: '"Simple average", "Triangular estimate"',
    memoryTip: 'Tri = 3. Just add them up and divide by three.',
    context: 'Used when historical data is thin and you don\'t want to over-weight the realistic estimate.',
    examStrategy: 'Only use this if specifically mentioned. Otherwise, assume Beta.',
    exampleScenario: 'O=2, R=5, P=14. Te = (2 + 5 + 14) / 3 = 7 days.'
  },
  { 
    id: 'pert-sd', 
    category: Category.Schedule, 
    name: 'PERT - Standard Deviation', 
    formula: '(Pessimistic - Optimistic) / 6', 
    description: 'A measure of the risk or variability of an estimate.', 
    trigger: '"Precision", "Confidence level", "Sigma"',
    memoryTip: 'The spread between extremes divided by 6 PERT units.',
    context: 'Smaller SD means high confidence; larger SD means high risk.',
    examStrategy: 'Used to calculate probability ranges (e.g., 95% = +/- 2 sigma).',
    exampleScenario: 'P=15, O=3. SD = 12 / 6 = 2 days. If Te is 10, the range is 8-12 days.'
  },
  { 
    id: 'float', 
    category: Category.Schedule, 
    name: 'Total Float (Slack)', 
    formula: 'LS - ES or LF - EF', 
    description: 'Amount of time an activity can be delayed without delaying the finish date.', 
    trigger: '"Slack", "Path buffer"',
    memoryTip: 'Late - Early. On Critical Path, Float is always 0.',
    context: 'An asset for PMs. Allows for resource leveling and managing delays.',
    examStrategy: 'If float is 0, the task is on the Critical Path. Negative float means you are behind.',
    exampleScenario: 'LS is Day 10, ES is Day 7. Float = 3 days. You can delay the start by 3 days.'
  },

  // --- 5. Agile Metrics ---
  { 
    id: 'agile-capacity', 
    category: Category.Agile, 
    name: 'Agile Team Capacity', 
    formula: 'Total Hours Available - Non-Project Time', 
    description: 'Measure of the team\'s actual time available for sprint work.', 
    trigger: '"Resource availability", "Sprint planning"',
    memoryTip: 'Potential - Distractions = Real Work Time.',
    context: 'Crucial for sprint planning to prevent over-committing. Account for meetings and holidays.',
    examStrategy: 'Capacity is often used to adjust Velocity. If capacity drops (holidays), velocity usually drops.',
    exampleScenario: 'Team has 400 hours, but 80 hours are spent in Scrum ceremonies. Capacity is 320 hours.'
  },
  { 
    id: 'cycle-time', 
    category: Category.Agile, 
    name: 'Cycle Time', 
    formula: 'Work Completed Date - Work Start Date', 
    description: 'Time taken to complete a task once work has actually started.', 
    trigger: '"Active work duration", "Flow efficiency"',
    memoryTip: 'The "In-Progress" clock.',
    context: 'Focuses on the efficiency of the production process itself.',
    examStrategy: 'Don\'t confuse with Lead Time. Cycle time is just the active "coding/building" part.',
    exampleScenario: 'A developer starts a feature on Monday and finishes Wednesday. Cycle time = 2 days.'
  },
  { 
    id: 'lead-time', 
    category: Category.Agile, 
    name: 'Lead Time', 
    formula: 'Delivery Date - Start Date (Backlog Entry)', 
    description: 'Total time from request (backlog entry) to delivery.', 
    trigger: '"Customer wait time", "Request to delivery"',
    memoryTip: 'The "Customer\'s Clock" - from request to value.',
    context: 'Measures the responsiveness of the organization to customer needs.',
    examStrategy: 'Lead Time includes Cycle Time PLUS the time spent waiting in the backlog/queue.',
    exampleScenario: 'A user requests a button on Jan 1st. It is finished Jan 20th. Lead time = 20 days.'
  },

  // --- 6. Communications & Risk ---
  { 
    id: 'comms', 
    category: Category.Comms, 
    name: 'Communications Channels', 
    formula: 'N(N - 1) / 2', 
    description: 'The number of interaction paths between team members.', 
    trigger: '"Complexity increase", "New stakeholders added"',
    memoryTip: 'Handshake formula. N people each shaking (N-1) hands, / 2 to avoid doubles.',
    context: 'Complexity grows exponentially as people are added. Larger teams need tighter comms rules.',
    examStrategy: 'Usually asks for the "Increase." Calculate old N, then new N, and subtract.',
    exampleScenario: 'Team of 4 has 6 channels. Adding 1 person (N=5) results in 10 channels. Increase = 4.'
  },
  { 
    id: 'emv', 
    category: Category.Risk, 
    name: 'Expected Monetary Value (EMV)', 
    formula: 'Probability × Impact', 
    description: 'Quantifying risk in monetary terms.', 
    trigger: '"Decision tree", "Risk cost", "Reserve calculation"',
    memoryTip: 'P times I. The "Price Tag" of an uncertainty.',
    context: 'Used to calculate contingency reserves and make data-driven decisions between options.',
    examStrategy: 'Opportunities are positive EMV; threats are negative. Sum them for net EMV.',
    exampleScenario: '20% chance of a $50,000 fine. EMV = -$10,000.'
  },

  // --- 7. Financial & Procurement ---
  { 
    id: 'bcr', 
    category: Category.Financial, 
    name: 'Benefit-Cost Ratio (BCR)', 
    formula: 'Benefits / Costs', 
    description: 'Compares project value to project investment.', 
    trigger: '"Project selection", "Return per dollar"',
    memoryTip: 'Benefits on top. If > 1, the project is theoretically profitable.',
    context: 'Used during project initiation to select the most valuable initiatives.',
    examStrategy: 'Higher BCR is always better. Pay attention to "Net Benefit" vs "Total Benefit."',
    exampleScenario: 'Project costs $1M and returns $2.5M. BCR = 2.5.'
  },
  { 
    id: 'opp-cost', 
    category: Category.Financial, 
    name: 'Opportunity Cost', 
    formula: 'Value of Best Rejected Option', 
    description: 'The loss of potential gain from other alternatives when one is chosen.', 
    trigger: '"Choosing between A and B"',
    memoryTip: 'The "Cost of the path NOT taken."',
    context: 'Focuses on the trade-offs in investment decisions.',
    examStrategy: 'DO NOT subtract values. The cost is simply the *full value* of the rejected option.',
    exampleScenario: 'You chose Project A (NPV $100k) over Project B (NPV $85k). Opportunity cost is $85k.'
  },
  { 
    id: 'pta', 
    category: Category.Procurement, 
    name: 'Point of Total Assumption (PTA)', 
    formula: '[(Ceiling - Target Price) / Buyer Share] + Target Cost', 
    description: 'Cost point where the seller takes 100% of overrun liability.', 
    trigger: '"FPIF contract", "Seller risk wall"',
    memoryTip: 'Price gap / Buyer share + Cost. Beyond this, seller hits the floor.',
    context: 'Protects the buyer in incentive-based contracts by capping their liability.',
    examStrategy: 'Beyond PTA, the contract behaves like a Fixed Price contract. Seller profit drops $1 for every $1 spent.',
    exampleScenario: 'At PTA, the seller realizes that any further spend comes 100% from their target fee.'
  }
];

export const SAMPLE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'q-cv-sv',
    category: Category.EVM,
    question: 'Project status: BAC=$500k, EV=$180k, PV=$200k, AC=$220k. Calculate CV and SV.',
    steps: [
      'CV = EV - AC = $180,000 - $220,000 = -$40,000',
      'SV = EV - PV = $180,000 - $200,000 = -$20,000'
    ],
    finalAnswer: 'CV: -$40k, SV: -$20k',
    explanation: 'The project is over budget (negative CV) and behind schedule (negative SV). A classic troubled project scenario.'
  },
  {
    id: 'q-cpi-spi',
    category: Category.EVM,
    question: 'Using data: EV=$180k, PV=$200k, AC=$220k. Calculate CPI and SPI efficiency indices.',
    steps: [
      'CPI = EV / AC = 180 / 220 = 0.82',
      'SPI = EV / PV = 180 / 200 = 0.90'
    ],
    finalAnswer: 'CPI: 0.82, SPI: 0.90',
    explanation: 'Efficiency is below 1.0 in both areas. You are getting 82 cents of value for every dollar and working at 90% speed.'
  },
  {
    id: 'q-tcpi-calc',
    category: Category.EVM,
    question: 'Project BAC=$100k, EV=$40k, AC=$50k. What efficiency (TCPI) is needed to finish within original budget?',
    steps: [
      'Work Remaining = BAC - EV = $60k',
      'Funds Remaining = BAC - AC = $50k',
      'TCPI = 60 / 50 = 1.2'
    ],
    finalAnswer: 'TCPI: 1.2',
    explanation: 'A TCPI of 1.2 is high. The team must improve productivity by 20% over the original baseline to succeed.'
  },
  {
    id: 'q-comms-channels',
    category: Category.Comms,
    question: 'A project team grows from 10 members to 14. By how many channels did the complexity increase?',
    steps: [
      'Channels(10) = 10(9)/2 = 45',
      'Channels(14) = 14(13)/2 = 91',
      'Increase = 91 - 45 = 46'
    ],
    finalAnswer: '46 new channels',
    explanation: 'The communication paths more than doubled by adding only 4 people. This requires more formal comms planning.'
  },
  {
    id: 'q-pert-beta',
    category: Category.Schedule,
    question: 'A developer estimates a task: Optimistic=4 days, Realistic=10 days, Pessimistic=22 days. Calculate the Beta PERT duration.',
    steps: [
      'Te = (O + 4R + P) / 6',
      'Te = (4 + 40 + 22) / 6 = 11 days'
    ],
    finalAnswer: '11 days',
    explanation: 'The Beta distribution weights the Realistic estimate heavily, providing a more balanced duration than a simple average.'
  }
];
