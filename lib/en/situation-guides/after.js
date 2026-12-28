// Situation guides (English) — After Registration. Keys are the slugs in lib/situation-guides/after.js.
module.exports = {
    'check-claims-before-patent-fee': {
        title: 'After a decision to grant, compare your product with the claims before paying the patent fee',
        description: 'If you received a decision to grant a Korean patent, compare your final product with the claims within the 3 months before paying the registration fee. Why your own published patent can block your later filings, and the right order for divisional and follow-up applications.',
        card: { q: 'Is there anything to check before paying the registration fee?', a: 'After the decision to grant and before paying, compare your actual product with the claims and consider a divisional application if needed.' },
        body: `
!!A decision to grant does not mean the product you are about to launch is fully protected.!!
The 3 months before you pay the registration fee are your last chance to tailor the right to your product.

Products keep changing after filing. You change the structure to improve performance, or remove parts to cut costs.
So when you receive a decision to grant, you must ask:

> “Can the granted claims protect the product we are about to sell?”

▌When do you pay the registration fee?

Registration takes place when you pay the first 3 years of fees within 3 months of receiving a copy of the decision to grant.
Under {{Article 87 of the Korean Patent Act}}, the patent right arises on registration, and the specification and drawings are then published in the registration gazette.

▌Your own published patent can block your next application

What happens if you pay without checking, the registration is published, and then you file an improved invention?

[표]
| Date | What happens |
| March 1, 2026 | Original invention filed |
| October 30, 2026 | Decision to grant |
| November 30, 2026 | Original patent published on registration |
| December 10, 2026 | Follow-up application for the improved invention |

The examiner can use your patent gazette published on November 30 to judge whether the improved invention filed on December 10 could easily have been conceived. ({{Article 29(2) of the Korean Patent Act}})
Having the same applicant does not exempt you from this. Publications required by law are not covered by the grace period either.

In short, !!once your patent is published first, it can become an obstacle to your next patent.!!

▌How to compare the claims with the product

Under {{Article 97 of the Korean Patent Act}}, the scope of protection is determined by what is written in the claims. Check the following one by one.

✔ Whether every element of the claim is present in the product
✔ Whether the elements are combined in the same way
✔ Whether any part has been replaced by a different element
✔ Whether any element is missing or substituted
✔ Whether the doctrine of equivalents could apply to the changed parts

For a service invention, compare the processing steps in the claims with the actual processing in your service.

▌What to do depending on the result

[표]
| Result | Response |
| The product falls within the claims | Pay the fee as is. If a new feature matters, consider a separate application |
| The changed structure is already described in the first specification | Consider a divisional application (within 3 months of receiving the decision, before registration) |
| The changed structure is not in the first specification | Consider a new application or, if the requirements are met, a priority application |

▌If you need a follow-up application, the order matters

1) Plan the fee payment within the payment deadline
2) File a follow-up application covering the improvements in your final product (including variations competitors might use)
3) Pay the registration fee for the original application after the follow-up is filed

!!This does not mean delaying payment for its own sake. It means deciding the order within the deadline.!!
`,
        faqs: [
            { q: 'What if I miss the 3-month payment deadline?', a: 'Even after the period, you can pay late within 6 months, and after that there is a restoration procedure for a limited time. But a surcharge applies and the right becomes less secure, so paying on time is the rule.' },
            { q: 'Is a divisional application expensive?', a: 'It costs about as much as a new application. So we first compare whether a divisional application is really needed or the existing claims are enough.' },
            { q: 'Can you review a patent handled by another firm?', a: 'Yes. Send us the decision to grant, the claims and photos or descriptions of your final product, and we will compare them. We can do this remotely from anywhere.' }
        ],
        recommend: [
            'You received a decision to grant but your product structure has changed',
            'You still have time left in the 3-month payment period',
            'You find it hard to judge whether you need a divisional or improvement application'
        ],
        services: [['/patent', 'Patent and utility model filing'], ['/startup', 'Startup IP strategy']]
    },

    'missed-patent-annual-fee': {
        title: 'Missed a patent annuity? Save it within the 6-month late payment and 3-month restoration periods',
        description: 'Even if you missed a Korean patent annuity payment, you can save the patent within the 6-month late payment period and the 3-month restoration period. A consultation where both periods had passed, and how to manage annuities.',
        card: { q: 'I forgot to pay the annuity fee', a: 'Within the late payment or restoration period, the right can be saved. Check your deadlines in advance on ipbot1.com.' },
        body: `
!!Even after the annuity deadline, you can save your patent within 9 months.!!
But once that period has passed too, there is no way to bring it back.

Not long ago a business owner called us in a hurry. Their patent had lapsed, and they asked whether it could be revived.
When we looked it up, the patent had been pledged as collateral with the Korea Technology Finance Corporation (KIBO), so its lapse could bring further disadvantages.

But both the late payment period and the restoration period had already passed.
!!Legally, there was no way left to revive the right.!!

▌When are annuities paid?

✔ Years 1–3: paid all at once on registration.
✔ From year 4: paid by the due date every year to keep the right alive.
✔ Annuity = base fee + number of claims × additional fee. It rises with more claims and with each year.
✔ Individuals and SMEs can get reductions.

▌If you miss it, you have two more chances

[표]
| Stage | Period | What to pay |
| Normal payment | By the due date each year | Annuity |
| Late payment | 6 months after the due date | Annuity + surcharge depending on the delay |
| Restoration | 3 months after the late payment period ends | Twice the annuity + request for restoration |
| No restoration | All of the above periods have passed | The right is gone for good |

▌What happens when all the periods have passed

✔ The patent right disappears completely.
✔ You cannot stop others from using the same technology.
✔ Even if you file the same invention again, it cannot be registered because your own patent has already been published.

To file anew, you would need something more advanced than the old patent, so in practice recovery becomes difficult.

▌How not to miss annuities

✔ Sign up for annuity payment notices on Patent-ro, the online filing site of Korea’s Ministry of Intellectual Property.
✔ Have your patent firm manage the deadlines.
✔ On Unic Patent & Law Office’s [ipbot1.com](https://ipbot1.com), you can check annuity deadlines right away with your patent number.

!!Managing annuities is as important as filing and registration.!! Especially for patents used as collateral, for investment or for support programs, a lapse does more damage.
`,
        faqs: [
            { q: 'How do I know if my patent is in the late payment period?', a: 'You can check the payment status in the patent register on KIPRIS or Patent-ro. Give us the patent number and we will tell you the time left and the amount due right away.' },
            { q: 'How do I apply for restoration?', a: 'Within the restoration period, you pay twice the annuity and file a request for restoration. Calculating the periods is tricky, so it is safest to check the dates and act right away.' },
            { q: 'Do I have to pay annuities for a patent I no longer use?', a: 'If a patent is not used in your business, letting it lapse by not paying is an option. But first check that it is not tied to collateral, contracts or support programs.' }
        ],
        recommend: [
            'You think you missed an annuity due date',
            'Your company wants to manage the deadlines of several patents at once',
            'You hold a patent used as collateral or for investment'
        ],
        services: [['/patent', 'Patent and utility model filing'], ['/price', 'Fees']]
    },

    'patent-claim-scope': {
        title: 'Patent claim scope: why it matters more than registration',
        description: 'Even a registered patent cannot stop a competitor’s product if its claims are narrow. The all-elements rule, registration-first versus scope-first office action responses, and Korean and US examination compared, explained by patent attorney Junhyeok Lee.',
        card: { q: 'How broad is my registered right?', a: 'The scope of a right is set by its claims. We check together whether a competing product falls within your right.' },
        body: `
!!“It looks the same, so why isn’t it infringement?” The answer is usually in the claims.!!
Even a registered patent is easy to design around if its claims are narrow.

Many clients look at a competitor’s product, call it “obvious infringement” and ask us to send a warning letter.
But when we read the registered claims, we often find their scope was narrowed during examination, making it hard to claim infringement with the current patent.

▌The test for infringement: the all-elements rule

Patent infringement is not judged by whether the products look alike.
!!It is infringement only if the other product has every element of a registered claim.!!

✔ If even one element is missing, it is not infringement.
✔ Even if the function is similar, different elements mean no infringement.

▌Always compare against the “registered claims”

[표]
| Side | What to compare |
| Yours | The claims of the registered patent (not the claims as filed or as published in the application) |
| Theirs | The product they actually sell or use |

Claims are written broadly at filing but are often narrowed a lot when responding to office actions.
That is why something can be infringement under the published application but not under the registered patent.

▌The fork in the road comes at the office action response

[표]
| | Registration first | Scope first |
| Claims | Narrowed a lot, as the examiner asks | Narrowed only as much as needed to keep a difference from the prior art |
| Chance of registration | High | May be lower |
| Time to registration | Short | May be longer (re-examination, etc.) |
| Cost | One response | Two or more responses, plus re-examination fees |
| The right after registration | Narrow, possibly hard to enforce | Better for enforcement |

Many clients want quick registration for projects, certifications or investment. That choice is not wrong in itself.
But you should decide knowing that you may end up with !!a patent that is “registered” on paper but stops no competitor at all.!!

▌Korean and US examination compared

[표]
| | Korea | US |
| Chances to amend | Limited (about 1–2) | Relatively many |
| After a rejection | Request for re-examination (with a fee) | Request for continued examination (RCE) |
| Practice | Narrow a lot to get registered in one go | Keep the scope through several responses |

Korea is geared to fast examination and fast registration, so applicants do not get many chances to amend. That is why it matters to prepare detailed dependent claims from the first draft of the specification.

▌Summary

A filing strategy should be built not only on “will it be registered?” but on “what can it stop once registered?”
Before writing your response, be sure to decide with your patent attorney whether fast registration or a broad right comes first.
`,
        faqs: [
            { q: 'Can I broaden the scope of a patent that is already registered?', a: 'Corrections that broaden claims after registration are not allowed. But if you have a related application or divisional application still under examination, you can set a different scope there.' },
            { q: 'Can you check whether a competitor’s product infringes my patent?', a: 'Yes. We carry out an infringement analysis comparing the registered claims with the other product element by element. Based on the result, we decide together on a warning letter, negotiation or other steps.' },
            { q: 'Can I send a warning letter with only a published application?', a: 'After the application is published, a warning can later be the basis for a claim for compensation. But enforcement of the right is judged after registration, based on the registered claims.' }
        ],
        recommend: [
            'You think a competitor’s product infringes your patent',
            'You are about to respond to an office action and wonder how far to narrow the claims',
            'You want to know what your registered patent can actually stop'
        ],
        services: [['/dispute-transfer', 'IP disputes'], ['/patent', 'Patent and utility model filing']]
    }
};
