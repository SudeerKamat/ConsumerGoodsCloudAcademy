/* ==============================================================
   CG Cloud Academy — Quiz Engine
   Vanilla JS. Questions live in QUIZ_DATA below.
   Add/edit categories or questions freely — UI handles the rest.
   ============================================================== */

(function () {
  'use strict';

  /* ---------------- 1. QUESTION BANK ---------------- */
  const QUIZ_DATA = {
    beginner: {
      title: 'Beginner — what is CG Cloud?',
      pass: 70,
      questions: [
        {
          q: 'Consumer Goods Cloud is built primarily for which type of company?',
          options: [
            'Retailers like Walmart and Tesco',
            'Consumer goods manufacturers like Coca-Cola or Unilever',
            'Direct-to-consumer eCommerce brands',
            'Logistics and shipping companies'
          ],
          correct: 1,
          explanation: 'CG Cloud serves manufacturers selling THROUGH retailers, not retailers themselves.'
        },
        {
          q: 'CG Cloud is layered on top of which base Salesforce product?',
          options: ['Service Cloud', 'Sales Cloud', 'Marketing Cloud', 'Commerce Cloud'],
          correct: 1,
          explanation: 'CG Cloud requires Sales Cloud licences underneath; it adds CG-specific objects and features.'
        },
        {
          q: 'Which persona spends the most time in the CG Cloud mobile app?',
          options: [
            'Trade Marketing Manager',
            'Field Sales Rep / Merchandiser',
            'Salesforce Administrator',
            'Finance Controller'
          ],
          correct: 1,
          explanation: 'Reps live in the mobile app — visiting stores, taking orders, capturing audits, often offline.'
        },
        {
          q: 'A "Visit" in CG Cloud represents:',
          options: [
            'A customer\'s visit to a website',
            'A field rep\'s appointment at a single retail store',
            'A quarterly business review',
            'A trade show event'
          ],
          correct: 1,
          explanation: 'A Visit = one rep + one store + one moment in time. The heart of CG Cloud.'
        },
        {
          q: 'Which of these is NOT a typical CG Cloud module?',
          options: [
            'Retail Execution',
            'Visit Management',
            'Trade Promotion Management',
            'Online Storefront Builder'
          ],
          correct: 3,
          explanation: 'Online storefronts are Commerce Cloud territory — CG Cloud is B2B field sales.'
        },
        {
          q: 'Why does CG Cloud need offline-first mobile?',
          options: [
            'Reps don\'t have laptops',
            'Cell coverage is unreliable in big-box stores and basements',
            'Salesforce charges less for offline data',
            'Privacy regulations require it'
          ],
          correct: 1,
          explanation: 'Reps work in places with poor signal — offline is non-negotiable.'
        }
      ]
    },

    'data-model': {
      title: 'Data Model — the foundation',
      pass: 75,
      questions: [
        {
          q: 'In CG Cloud, a Retail Store is most commonly modelled as:',
          options: [
            'A custom object called RetailStore__c',
            'An Account record with a Retail Store record type',
            'A Contact record',
            'An Asset record'
          ],
          correct: 1,
          explanation: 'Retail Store = Account record + Retail Store record type. No custom object needed.'
        },
        {
          q: 'What is the difference between AssessmentIndDefinition and AssessmentInd?',
          options: [
            'They are the same object',
            'AssessmentIndDefinition is a template; AssessmentInd is a filled-in answer',
            'AssessmentInd is a template; AssessmentIndDefinition is the answer',
            'One is for surveys, the other for orders'
          ],
          correct: 1,
          explanation: 'The "Definition" suffix = template. Without it = the actual record from a real visit.'
        },
        {
          q: 'Which object stores the COMPUTED score from a visit\'s assessments?',
          options: ['AssessmentInd', 'RetailVisitKpi', 'VisitTask', 'ActionPlanItem'],
          correct: 1,
          explanation: 'RetailVisitKpi holds the computed score (actual vs target).'
        },
        {
          q: 'You need to know "which products SHOULD be in this store". Query:',
          options: [
            'AccountProduct',
            'AssortmentProduct (joined with Assortment.AccountId for the chain)',
            'OrderItem',
            'InventoryItem'
          ],
          correct: 1,
          explanation: 'Assortment + AssortmentProduct = the plan. AccountProduct = the reality.'
        },
        {
          q: 'A "void" in CG Cloud terminology means:',
          options: [
            'A cancelled order',
            'A mandatory product missing from a store\'s carried list',
            'An empty Visit record',
            'A deleted record'
          ],
          correct: 1,
          explanation: 'Void = should be there (Assortment) but isn\'t (AccountProduct). The rep\'s opportunity.'
        },
        {
          q: 'What is an Action Plan Template used for?',
          options: [
            'A template for marketing campaigns',
            'A reusable checklist of tasks attached to visits',
            'A pricing template for orders',
            'A schedule of events for the year'
          ],
          correct: 1,
          explanation: 'Templated tasks → instantiated as ActionPlan + ActionPlanItem on each Visit.'
        },
        {
          q: 'When a Visit is created, which object holds the rep\'s individual checklist items?',
          options: ['Task', 'ActionPlanItem', 'VisitTask', 'AssessmentInd'],
          correct: 2,
          explanation: 'VisitTask is the per-visit task (often generated from ActionPlanItems).'
        },
        {
          q: 'Which standard object holds order line items in CG Cloud?',
          options: ['OrderProduct', 'OrderLine__c', 'OrderItem', 'OrderDetail'],
          correct: 2,
          explanation: 'OrderItem is the standard Sales Cloud object reused by CG Cloud.'
        }
      ]
    },

    'retail-execution': {
      title: 'Retail Execution',
      pass: 70,
      questions: [
        {
          q: 'The "Five Ps" of Perfect Store are:',
          options: [
            'Price, Promotion, Place, Product, People',
            'Presence, Position, Price, Promotion, Pack/Stock',
            'Profit, Performance, People, Process, Product',
            'Price, Pack, Product, Position, Persuasion'
          ],
          correct: 1,
          explanation: 'Memorise: Presence, Position, Price, Promotion, Pack/Stock — the universal CG measurement framework.'
        },
        {
          q: 'Where should KPI rollup logic typically be implemented FIRST?',
          options: [
            'Apex trigger',
            'Formula field',
            'Record-triggered Flow',
            'Process Builder'
          ],
          correct: 2,
          explanation: 'Default to Flow for rollup. Use Apex only when Flow cannot express the logic.'
        },
        {
          q: 'Which is a sign of "KPI sprawl"?',
          options: [
            'Reps complete surveys faster over time',
            'A 60-question survey at every visit',
            'Two KPIs per visit',
            'KPI scores trending upwards'
          ],
          correct: 1,
          explanation: 'Cap KPIs — fewer, sharper measurements beat dozens of weak ones.'
        },
        {
          q: 'The recommended max KPIs per visit is roughly:',
          options: ['3–5', '10–15', '30–40', 'No limit'],
          correct: 1,
          explanation: '10–15 is the practical ceiling before quality drops.'
        },
        {
          q: 'A KPI definition\'s "Weight" property is used for:',
          options: [
            'Sorting reports alphabetically',
            'Computing a composite score across multiple KPIs',
            'Setting the rep\'s commission',
            'Filtering data on mobile'
          ],
          correct: 1,
          explanation: 'Weighted average across KPIs produces a single store score.'
        },
        {
          q: 'Different store formats (e.g., convenience vs supermarket) should typically:',
          options: [
            'Use the same KPI set for fairness',
            'Have channel-specific KPI templates',
            'Skip KPI scoring entirely',
            'Be measured manually only'
          ],
          correct: 1,
          explanation: 'A convenience store and a supercentre are not comparable on identical KPIs.'
        }
      ]
    },

    'visit-management': {
      title: 'Visit Management',
      pass: 70,
      questions: [
        {
          q: 'How many states are typical in the Visit lifecycle?',
          options: ['2', '4', '6', '10'],
          correct: 2,
          explanation: 'Planned → Released → InProgress → Complete → Reviewed → Closed (plus Cancelled).'
        },
        {
          q: 'The recommended approach for routing field reps is:',
          options: [
            'Custom Apex routing engine',
            'Reps figure out their own day',
            'Use Salesforce Maps or similar dedicated tool',
            'Email manager every morning'
          ],
          correct: 2,
          explanation: 'Don\'t reinvent routing. Salesforce Maps / Field Service have mature engines.'
        },
        {
          q: 'GPS location during check-in should be used as:',
          options: [
            'A hard block — refuse check-in if too far',
            'A flag for review when significantly off',
            'Display only, ignored by the system',
            'Required only on Mondays'
          ],
          correct: 1,
          explanation: 'GPS fails in basements and malls. Flag, don\'t block.'
        },
        {
          q: 'When a Visit is "Closed":',
          options: [
            'It can still be edited freely',
            'It is locked from edits, preserving the audit trail',
            'It is automatically deleted after 30 days',
            'It hides from all reports'
          ],
          correct: 1,
          explanation: 'Closed = audit-locked. Use validation rules to prevent edits.'
        },
        {
          q: 'For a recurring weekly visit, the right place to generate visits is:',
          options: [
            'Manually by the rep each Monday',
            'A scheduled automation (Flow or Apex Schedulable)',
            'On-demand by managers',
            'Whenever the system feels like it'
          ],
          correct: 1,
          explanation: 'Schedule-triggered Flow or Apex Schedulable creates visits ahead of time.'
        },
        {
          q: 'Why is "soft-deleting" (deleting) a Visit dangerous?',
          options: [
            'It costs money',
            'It removes history, breaks reporting and KPI trends',
            'Salesforce sends an alert email',
            'It changes the rep\'s commission'
          ],
          correct: 1,
          explanation: 'Use Cancelled status, never delete. Audit and trend data depend on history.'
        }
      ]
    },

    'order-management': {
      title: 'Order Management',
      pass: 70,
      questions: [
        {
          q: 'Direct Store Delivery (DSD) is most common in which categories?',
          options: [
            'Apparel and footwear',
            'Beverages, snacks, and fresh dairy',
            'Electronics and appliances',
            'Software and digital goods'
          ],
          correct: 1,
          explanation: 'High-frequency, perishable, or bulky categories use DSD — driver delivers off the truck.'
        },
        {
          q: '"Penny-Perfect Pricing" refers to:',
          options: [
            'A discount of one cent per case',
            'A pricing engine that produces exact totals including discounts, promos, taxes, fees',
            'A Salesforce billing system',
            'A retailer loyalty program'
          ],
          correct: 1,
          explanation: 'Penny-Perfect = the pricing engine that gets every line exactly right.'
        },
        {
          q: 'Returns should be modelled as:',
          options: [
            'Negative-quantity orders',
            'Separate ReturnOrder records linked to the original order',
            'Cases',
            'Tasks on the original order'
          ],
          correct: 1,
          explanation: 'ReturnOrder + ReturnOrderLineItem keeps gross/net reporting clean.'
        },
        {
          q: 'When Salesforce and ERP both touch order data, the safest rule is:',
          options: [
            'Both systems can edit any field at any time',
            'One source of truth per field — usually Salesforce until submit, ERP after',
            'Always ERP wins',
            'Always Salesforce wins'
          ],
          correct: 1,
          explanation: 'The "double truth" trap is real. Define ownership per field upfront.'
        },
        {
          q: 'For high-volume order submission to ERP, the best integration pattern is:',
          options: [
            'Synchronous callout per order',
            'Event-driven (Platform Event / async)',
            'Daily CSV email',
            'Phone call to the warehouse'
          ],
          correct: 1,
          explanation: 'Sync callouts per order will hit API limits. Async events scale.'
        }
      ]
    },

    assortment: {
      title: 'Assortment Planning',
      pass: 70,
      questions: [
        {
          q: 'Assortment vs AccountProduct — which is the "plan" and which is the "reality"?',
          options: [
            'Both are reality',
            'Assortment = plan, AccountProduct = reality',
            'AccountProduct = plan, Assortment = reality',
            'Both are plans'
          ],
          correct: 1,
          explanation: 'Assortment + AssortmentProduct describe the plan; AccountProduct records what each store actually carries.'
        },
        {
          q: 'When an old assortment is replaced, the right action on AccountProduct is:',
          options: [
            'Delete records that are no longer in the new assortment',
            'Set IsCarried = false; preserve history',
            'Nothing; let them rot',
            'Move them to a custom archive object'
          ],
          correct: 1,
          explanation: 'Cancel-style flag preserves history for trend reporting.'
        },
        {
          q: 'Where should void analysis be SURFACED for highest impact?',
          options: [
            'Monthly email to managers',
            'On the Visit page, especially mobile, before the rep meets the buyer',
            'Annual review',
            'Hidden in a custom report'
          ],
          correct: 1,
          explanation: 'Visit-time visibility = same-day order. Anywhere else = forgotten.'
        },
        {
          q: 'Distribution from Assortment to AccountProduct is best run:',
          options: [
            'Manually by data analysts',
            'As a generator job (Apex batch / Flow) — re-runnable and idempotent',
            'In real-time on every record save',
            'Once a year only'
          ],
          correct: 1,
          explanation: 'Generator pattern: idempotent batch upserts AccountProduct rows.'
        }
      ]
    },

    promotions: {
      title: 'Trade Promotions (TPM)',
      pass: 70,
      questions: [
        {
          q: 'The TPM lifecycle in order is:',
          options: [
            'Plan → Settle → Execute → Evaluate',
            'Plan → Commit → Execute → Claim → Settle → Evaluate',
            'Execute → Plan → Settle → Claim',
            'Plan → Buy → Sell → Bill'
          ],
          correct: 1,
          explanation: 'Six stages, each a distinct phase with its own data and permissions.'
        },
        {
          q: 'A "scan-back" promotion mechanic means:',
          options: [
            'Discount taken at the order entry',
            'Lump sum invoiced after the period',
            'Retailer pays full price, claims back per unit sold',
            'Free goods given upfront'
          ],
          correct: 2,
          explanation: 'Scan-back = pay-per-actual-sell-through. Trust required.'
        },
        {
          q: '"Cannibalisation" in promotion analysis is the risk that:',
          options: [
            'Customers steal product',
            'Volume shifts between your own SKUs without growing the category',
            'A competitor undercuts your price',
            'The promotion expires early'
          ],
          correct: 1,
          explanation: 'Always measure lift at category level to detect SKU swaps within your own portfolio.'
        },
        {
          q: 'Tying promotion EXECUTION to a visit is done via:',
          options: [
            'A custom field on Account',
            'An Assessment Indicator on the Visit ("Endcap built?")',
            'A Case record',
            'An email to the manager'
          ],
          correct: 1,
          explanation: 'Auto-add the assessment to visits during the promo window — execution evidence.'
        },
        {
          q: 'Approval thresholds for promotions are best implemented with:',
          options: [
            'Hard-coded in Apex',
            'Approval Processes — declarative & audit-friendly',
            'Email approvals',
            'Spreadsheet sign-off'
          ],
          correct: 1,
          explanation: 'Approval Processes have built-in audit history and routing.'
        }
      ]
    },

    mobile: {
      title: 'Mobile & Offline',
      pass: 70,
      questions: [
        {
          q: 'The "Briefcase" in CG Cloud Mobile is:',
          options: [
            'A physical device for reps',
            'The scoped data downloaded to a user\'s device for offline use',
            'A shared cloud folder',
            'A type of approval'
          ],
          correct: 1,
          explanation: 'Briefcase Builder defines what each user gets in their device cache.'
        },
        {
          q: 'For most fields, the simplest practical conflict-resolution policy is:',
          options: [
            'First-write-wins',
            'Last-write-wins',
            'Manual resolution always',
            'Random selection'
          ],
          correct: 1,
          explanation: 'Default to last-write-wins; design exceptions for high-value fields.'
        },
        {
          q: 'A target initial sync time for an experienced rep on Wi-Fi should be:',
          options: ['Under 30 seconds', 'Under 2 minutes', 'Under 30 minutes', 'No limit'],
          correct: 1,
          explanation: 'Aim for 2 min. Above that, reps complain and adoption drops.'
        },
        {
          q: 'Photos in mobile workflows should be:',
          options: [
            'Uploaded at full camera resolution',
            'Resized client-side (e.g., 1200px max) before upload',
            'Stored as base64 in record fields',
            'Sent via email'
          ],
          correct: 1,
          explanation: 'Storage and bandwidth balloon fast; client-side resize is essential.'
        }
      ]
    },

    einstein: {
      title: 'Einstein for CG',
      pass: 70,
      questions: [
        {
          q: 'Einstein Image Recognition output is best treated as:',
          options: [
            'A separate UI track with custom dashboards',
            'A data source that populates AssessmentInd records',
            'A read-only black box',
            'An audit-only feature'
          ],
          correct: 1,
          explanation: 'Treat IR as input — downstream KPI rollup logic stays untouched.'
        },
        {
          q: 'Visit Recommendations should:',
          options: [
            'Replace the rep\'s entire schedule',
            'Augment the schedule with high-impact extra stops',
            'Be hidden from reps',
            'Be approved by HR'
          ],
          correct: 1,
          explanation: 'Augment, don\'t override — or you lose rep trust.'
        },
        {
          q: 'Why is human-in-the-loop review essential for IR-populated data?',
          options: [
            'Compliance demands it',
            'Models aren\'t 100% accurate; one bad photo could pollute many records',
            'Salesforce charges per AI call',
            'Reps need to feel useful'
          ],
          correct: 1,
          explanation: 'Always confirm before save. Trust dies fast on bad data.'
        },
        {
          q: 'When new SKUs launch, the IR model usually needs:',
          options: [
            'Nothing — it auto-adapts',
            'Retraining with annotated reference images of the new SKUs',
            'A new Salesforce org',
            'A new mobile app version'
          ],
          correct: 1,
          explanation: 'Plan a quarterly retraining cadence aligned with SKU launches.'
        }
      ]
    },

    implementation: {
      title: 'Implementation',
      pass: 70,
      questions: [
        {
          q: 'Permissions in a CG Cloud implementation should primarily be granted via:',
          options: [
            'Profiles only',
            'Permission Sets — additive, role-based',
            'Manual sharing',
            'Public groups'
          ],
          correct: 1,
          explanation: 'Permission sets are the modern best practice; profiles are minimal baselines.'
        },
        {
          q: 'Before broad rollout, you should run a pilot for at least:',
          options: ['1 hour', '1 day', '1–2 weeks with real reps', 'Never — go big-bang'],
          correct: 2,
          explanation: 'Hidden FLS, briefcase, and integration issues only surface in real-world use.'
        },
        {
          q: 'A useful first dashboard for sales managers is:',
          options: [
            'Stock prices',
            'Score by rep / score by store / overdue visits',
            'Helpdesk ticket volumes',
            'Number of users logged in'
          ],
          correct: 1,
          explanation: 'Manager dashboards focus on coaching levers — score and overdue visits.'
        }
      ]
    },

    architect: {
      title: 'Architect-level',
      pass: 80,
      questions: [
        {
          q: 'The CORRECT default order for solving a CG Cloud requirement is:',
          options: [
            'Apex → Flow → Configuration',
            'Configuration → Flow → Apex',
            'Build a managed package',
            'Hire a consultant'
          ],
          correct: 1,
          explanation: 'Configure-before-code: exhaust OOTB, then Flow, then Apex.'
        },
        {
          q: 'Account hierarchies in CG Cloud often use how many levels?',
          options: ['1 (flat)', '2', '4 (Group → Banner → Region → Store)', '10+'],
          correct: 2,
          explanation: '4 levels reflect retailer reality: TPM at banner, assortment at region, visits at store.'
        },
        {
          q: 'For 50 reps × 12 visits/day × 250 days, annual visit volume is:',
          options: ['1,500', '15,000', '150,000', '1,500,000'],
          correct: 2,
          explanation: '~150k Visits/year + ~3M child records. Plan archiving early.'
        },
        {
          q: 'When BOTH Salesforce and ERP can write the order, you should:',
          options: [
            'Allow free editing in both',
            'Define one source of truth per field; usually Salesforce until submit, ERP after',
            'Send all writes through email',
            'Disable the ERP'
          ],
          correct: 1,
          explanation: 'The "double truth" trap silently corrupts data. Single ownership per field.'
        },
        {
          q: 'When should you reach for Enterprise Territory Management (ETM)?',
          options: [
            'Always — it\'s best practice',
            'When standard Account ownership / sharing rules cannot model overlapping or shifting territories',
            'Only for retailers',
            'Never'
          ],
          correct: 1,
          explanation: 'ETM is powerful but adds complexity. Use only when sharing rules break down.'
        }
      ]
    }
  };

  /* ---------------- 2. STATE ---------------- */
  function loadState() {
    try { return JSON.parse(localStorage.getItem('cgca:quiz') || '{}'); }
    catch { return {}; }
  }
  function saveState(state) {
    localStorage.setItem('cgca:quiz', JSON.stringify(state));
  }

  /* ---------------- 3. RENDERING ---------------- */
  function renderCategory(catKey, container) {
    const cat = QUIZ_DATA[catKey];
    if (!cat) return;
    const state = loadState();
    const catState = state[catKey] || { answers: {}, completed: false, score: 0 };

    const wrap = document.createElement('section');
    wrap.className = 'card';
    wrap.id = catKey;
    wrap.innerHTML = `
      <div class="u-flex" style="justify-content:space-between; align-items:center; flex-wrap:wrap; gap:.5rem;">
        <h2 style="margin:0;">${cat.title}</h2>
        <span class="chip ${catState.completed ? (catState.score>=cat.pass?'chip--success':'chip--warning') : 'chip--primary'}">
          ${catState.completed ? `Last score: ${catState.score}%` : `${cat.questions.length} questions · pass ${cat.pass}%`}
        </span>
      </div>
      <p class="u-text-muted">Pick the best answer for each question. You'll see feedback inline; click "Score quiz" to compute your total.</p>
      <div class="quiz-questions"></div>
      <div class="u-flex u-gap-2 u-mt-4" style="flex-wrap:wrap;">
        <button class="btn btn--primary quiz-score-btn">Score quiz</button>
        <button class="btn btn--outline quiz-reset-btn">Reset answers</button>
        <span class="quiz-result u-text-muted" style="align-self:center;"></span>
      </div>
    `;
    container.appendChild(wrap);

    const questionsWrap = wrap.querySelector('.quiz-questions');
    cat.questions.forEach((qd, qi) => {
      const qDiv = document.createElement('div');
      qDiv.className = 'quiz';
      qDiv.innerHTML = `
        <div class="quiz__q"><strong>Q${qi+1}.</strong> ${qd.q}</div>
        <div class="quiz__opts"></div>
        <div class="quiz__feedback"></div>
      `;
      const optsDiv = qDiv.querySelector('.quiz__opts');
      const fbDiv   = qDiv.querySelector('.quiz__feedback');

      qd.options.forEach((opt, oi) => {
        const btn = document.createElement('button');
        btn.className = 'quiz__opt';
        btn.type = 'button';
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          // Mark selection
          optsDiv.querySelectorAll('.quiz__opt').forEach(b => b.classList.remove('is-correct','is-wrong'));
          if (oi === qd.correct) {
            btn.classList.add('is-correct');
            fbDiv.className = 'quiz__feedback is-shown quiz__feedback--ok';
            fbDiv.innerHTML = `<strong>Correct.</strong> ${qd.explanation}`;
          } else {
            btn.classList.add('is-wrong');
            // also reveal correct
            optsDiv.querySelectorAll('.quiz__opt')[qd.correct].classList.add('is-correct');
            fbDiv.className = 'quiz__feedback is-shown quiz__feedback--err';
            fbDiv.innerHTML = `<strong>Not quite.</strong> ${qd.explanation}`;
          }
          // persist
          const s = loadState();
          if (!s[catKey]) s[catKey] = { answers: {}, completed: false, score: 0 };
          s[catKey].answers[qi] = oi;
          saveState(s);
        });

        // Restore previous answer
        if (catState.answers && catState.answers[qi] !== undefined) {
          if (catState.answers[qi] === qd.correct) {
            if (oi === qd.correct) btn.classList.add('is-correct');
          } else if (catState.answers[qi] === oi) {
            btn.classList.add('is-wrong');
            if (oi !== qd.correct) {
              // also pre-mark correct one
            }
          }
          if (oi === qd.correct && catState.answers[qi] !== qd.correct) {
            // show correct
          }
        }
        optsDiv.appendChild(btn);
      });

      // Restore feedback
      if (catState.answers && catState.answers[qi] !== undefined) {
        if (catState.answers[qi] === qd.correct) {
          fbDiv.className = 'quiz__feedback is-shown quiz__feedback--ok';
          fbDiv.innerHTML = `<strong>Correct.</strong> ${qd.explanation}`;
        } else {
          fbDiv.className = 'quiz__feedback is-shown quiz__feedback--err';
          fbDiv.innerHTML = `<strong>Not quite.</strong> ${qd.explanation}`;
          // mark correct option
          const opts = optsDiv.querySelectorAll('.quiz__opt');
          if (opts[qd.correct]) opts[qd.correct].classList.add('is-correct');
        }
      }

      questionsWrap.appendChild(qDiv);
    });

    // Score
    wrap.querySelector('.quiz-score-btn').addEventListener('click', () => {
      const s = loadState();
      const ans = (s[catKey] && s[catKey].answers) || {};
      let correct = 0;
      cat.questions.forEach((qd, qi) => {
        if (ans[qi] === qd.correct) correct++;
      });
      const pct = Math.round(correct / cat.questions.length * 100);
      s[catKey] = Object.assign(s[catKey] || {}, { completed: true, score: pct });
      saveState(s);

      const out = wrap.querySelector('.quiz-result');
      const pass = pct >= cat.pass;
      out.innerHTML = `<strong style="color:${pass ? 'var(--md-success)' : 'var(--md-warning)'}">
        ${correct} / ${cat.questions.length} = ${pct}% — ${pass ? '✓ Passed' : 'Try again'}
      </strong>`;
      // Update top chip too
      const chip = wrap.querySelector('.chip');
      chip.className = `chip ${pass ? 'chip--success' : 'chip--warning'}`;
      chip.textContent = `Last score: ${pct}%`;
    });

    // Reset
    wrap.querySelector('.quiz-reset-btn').addEventListener('click', () => {
      const s = loadState();
      delete s[catKey];
      saveState(s);
      // Re-render this category
      const parent = wrap.parentNode;
      parent.removeChild(wrap);
      renderCategory(catKey, parent);
    });
  }

  /* ---------------- 4. INIT ---------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const host = document.querySelector('[data-quiz-host]');
    if (!host) return;
    Object.keys(QUIZ_DATA).forEach(k => renderCategory(k, host));

    // Update overall score
    const updateOverall = () => {
      const s = loadState();
      const total = Object.keys(QUIZ_DATA).length;
      const done  = Object.keys(s).filter(k => s[k]?.completed).length;
      const passed = Object.keys(s).filter(k => s[k]?.completed && s[k].score >= QUIZ_DATA[k].pass).length;
      const stat = document.querySelector('[data-quiz-overall]');
      if (stat) stat.textContent = `${passed} / ${total} categories passed · ${done} attempted`;
    };
    updateOverall();
    document.addEventListener('click', updateOverall);
  });

})();
