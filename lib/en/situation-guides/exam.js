// Situation guides (English) — During Examination. Keys are the slugs in lib/situation-guides/exam.js.
module.exports = {
    'inventive-step-rejection': {
        title: 'Office action for lack of inventive step: 3 questions to overcome it',
        description: 'If you received an office action saying your invention could easily be made from existing technology, argue the difficulty of combining the elements with three questions. Korean Supreme Court standards and an autonomous driving example, explained by patent attorney Junhyeok Lee.',
        card: { q: 'I received an office action', a: 'We argue inventive step based on the difficulty of the combination and unexpected effects, and respond with arguments and amendments.' },
        body: `
!!An office action for lack of inventive step is not a final “no”. It is a chance to argue back.!!
The argument that “this element is not in the prior art, but it is easy to think of” can be challenged on the difficulty of the combination.

The most common objection in patent examination is lack of inventive step.
Put simply, it means “a person skilled in this field could easily make it by combining existing technologies.”

A recent office action our firm received was exactly this kind. Here it is, based on a real case, with the elements replaced by letters.

> Claimed invention = A (self-driving vehicle) + B (an element that presents a driving route)
> Prior art = only A, no B
> Examiner’s view = “A person skilled in autonomous driving could easily think of B and add it to A”

▌How is inventive step judged?

The Korean Supreme Court has held that you should not just take the elements apart and ask whether each one is known. You must look at the invention as a whole: whether the combination was difficult and what effects the combination produces. ({{Supreme Court Decision 97Hu1610, December 8, 1998}} and others)

Also, to reject by combining several prior art references, there must be a suggestion or motivation to combine them in the prior art, or it must be found that they could easily be combined given the level of technology and the needs of the industry at the time of filing. ({{Supreme Court Decision 2005Hu3284, September 6, 2007}})

In other words, !!the question is not “does B exist somewhere?” but “was there a reason to add B to A?”!!

▌Arguing the difficulty of the combination with 3 questions

① Are A and B technologies that are normally used together?
If A and B are closely related, the combination is considered easy. In that case, B itself needs something new.
On the other hand, if they are only loosely related and nothing in the prior art hints that a function like B is needed, you can argue there was no motivation to combine them.

② Do the two technologies solve the same problem?
If their purposes differ, combining them is less likely.

[표]
| | Problem to solve |
| Claimed invention (A+B) | Driving indoors, where GPS does not reach |
| Prior art A | Outdoor autonomous driving using GPS |

→ Since the basic purposes differ, you can argue there was no motivation to start from A and think of B.

③ Would a person skilled in A’s field normally know about B?
If they are in the same field (autonomous driving and sensors or electronic control), the combination is easily seen as obvious.
If the fields are completely different (autonomous driving and chemical materials), the argument that the combination is difficult gains strength.

▌What to add to your response

✔ That the combination produces an effect greater than simply adding the technologies together
✔ Figures from experimental data or comparisons, if you have them
✔ If needed, claim amendments that make the difference clear

But if you narrow the claims too much by amendment, you may get a registration that competitors can easily design around.
!!Finding the balance between registration and the scope of the right is the heart of an office action response.!!
`,
        faqs: [
            { q: 'What is the deadline for responding?', a: 'You must respond by the deadline in the office action (usually 2 months), and you can apply for an extension. If you miss it, the application may be rejected, so check the notice as soon as you receive it.' },
            { q: 'Another firm filed my application. Can you handle just the response?', a: 'Yes. After a change of representative, you can have us handle only the response and amendments. Send us the office action and the specification and we will review them first.' },
            { q: 'How much does a response cost?', a: 'At Unic Patent & Law Office, there is no additional charge for responding to an office action (arguments and amendments). We tell you the filing and registration attorney fees and KIPO official fees item by item before we start.' }
        ],
        recommend: [
            'You received an office action for lack of inventive step',
            'You find it hard to decide how far to narrow your claims',
            'Your application was rejected and you are considering re-examination or an appeal'
        ],
        services: [['/patent', 'Patent and utility model filing'], ['/price', 'Fees']]
    },

    'fast-track-examination': {
        title: 'Super-accelerated examination for patents and trademarks: registration in about 2 months',
        description: 'Super-accelerated examination in Korea, faster than accelerated examination, is for applications related to exports. A comparison of regular, accelerated and super-accelerated examination, who can apply, and using the PPH for foreign patents.',
        card: { q: 'I need registration fast, before investment', a: 'Accelerated or super-accelerated examination can greatly shorten the examination period.' },
        body: `
!!If your application relates to exports, super-accelerated examination can give you a result in about 2 months, faster than accelerated examination.!!
In some cases you can apply even without an export record.

Before an investment round, an export contract or a meeting with an overseas buyer, “when will the patent be granted?” becomes important.
Regular examination often takes about 2 years for patents and more than a year for trademarks, which does not fit business schedules.

▌Regular, accelerated and super-accelerated examination compared

[표]
| | Regular | Accelerated | Super-accelerated |
| Time (approx.) | Patents about 2 years, trademarks about 18 months | Patents 6 months or more, trademarks about 3 months | Patents and trademarks about 2 months |
| Who can use it | All applications | Applications being worked or prepared for working, venture companies and others | Export-related applications among those eligible for accelerated examination |

Even with accelerated examination, an office action often pushes the time past 6 months. Super-accelerated examination saves the most time for patents in particular.

▌Who can apply for super-accelerated examination?

Patents and utility models
✔ Applications eligible for accelerated examination for export promotion
✔ Applications in advanced technologies designated by Korea’s Ministry of Intellectual Property, such as semiconductors, AI and secondary batteries, that serve as the basis for a foreign filing under the Paris Convention

Trademarks
✔ Marks being exported or planned for export
✔ Applications serving as the basis for a Paris Convention priority claim or a Madrid international application

Export record
✔ In principle, an export record is required.
✔ But if the invention improves a product exported in the last 3 years, you can apply without a direct export record.
✔ SMEs and mid-sized companies selected in the last 3 years for the Ministry’s export and overseas dispute support programs (such as Global IP Star Companies) can also apply.

▌What do you gain from a fast registration?

① A Korean registration speeds up foreign patents
Once you have a Korean patent, you can use the Patent Prosecution Highway (PPH) for faster examination in the US, China, Japan and elsewhere.

② For trademarks, going abroad becomes easier
You can make better use of a Madrid international application, which helps with export contracts and with marks registered first by others abroad.

③ You can show a “registered patent” at investment and contract meetings

!!But super-accelerated examination does not guarantee registration. It only moves you up the queue; the requirements for registration are the same.!!
`,
        faqs: [
            { q: 'Is there a cost difference between accelerated and super-accelerated examination?', a: 'Both involve an additional official fee and the cost of preparing the request. We first check whether you are eligible, then tell you which one fits and the total cost.' },
            { q: 'I have already filed. Can I still apply?', a: 'If examination has been requested and you meet the requirements, you can apply after filing. You can also apply at the same time as filing.' },
            { q: 'How do I prove an export record?', a: 'With documents such as an export declaration certificate or an export contract. Which documents are accepted depends on the product and the type of transaction, so we check this together at the consultation.' }
        ],
        recommend: [
            'You need registration before an investment round or export contract',
            'Your company is also preparing foreign filings',
            'You want to know whether accelerated or super-accelerated examination fits you'
        ],
        services: [['/patent', 'Patent and utility model filing'], ['/trademark', 'Trademark registration']]
    },

    'domestic-priority-improvement': {
        title: 'Changed the structure after filing? Use a domestic priority application within one year',
        description: 'If your product structure improved after filing a Korean patent, you can bundle the improvements within one year of the first filing with a domestic priority application. How it differs from accelerated examination and provisional applications, with a date example.',
        card: { q: 'The structure got better after we filed', a: 'Within one year of your first filing, you can refile with the improvements under a domestic priority claim.' },
        body: `
!!If it has been less than a year since you filed, you can bundle your improved structure into one application.!!
With a domestic priority application, what you first filed keeps its original filing date.

It is very common to file an A+B structure and then, during development, add C or change B to improve performance.
You cannot simply add C to an application already filed, because amendments are allowed only within the scope of the original specification and drawings.

▌What is a domestic priority application?

{{Article 55 of the Korean Patent Act}} lets you file again within one year, claiming priority based on the invention described in the specification or drawings of an earlier application.
It keeps the benefit of the earlier filing date while gathering the invention and its improvements into one application.

▌Here is how the dates work

[표]
| Date | What happens |
| March 1, 2026 | First filing with structure A+B |
| During development | Improved structure with C added |
| November 10, 2026 | Domestic priority application covering both the original and the improved invention |

✔ A+B, written in the first application: judged as of March 1
✔ C, newly added: judged as of November 10

!!Not everything goes back to the first filing date.!! The newly added part is examined as of the new filing date.

▌Points to watch

✔ It must be done within one year of the first filing.
✔ If the first application has already been registered, you cannot claim priority from it.
✔ If the improvement was already written in the first specification, a divisional application may be an option instead of a priority claim.

▌Three systems with similar names, and how they differ

[표]
| | Accelerated examination | Provisional application | Domestic priority application |
| Purpose | Speeds up examination | Secures a filing date quickly | Bundles the original invention and improvements |
| When to use | You need registration fast | A disclosure is imminent | The technology changed after filing |
| Legal basis | Patent Act Art. 61 | Patent Act Art. 42-2 | Patent Act Art. 55 |
| Caution | Does not guarantee registration | New technology does not get the first filing date | Added parts are judged as of the new filing date |

The three can be used together. If a presentation is urgent, secure a date with a provisional application, file a priority application with the improvements within one year, and apply for accelerated examination if you qualify.
But the one-year domestic priority deadline and the 14-month deadline for submitting claims in a provisional application are different, so manage them separately.
`,
        faqs: [
            { q: 'What happens to the first application after a priority application?', a: 'When you claim domestic priority, the earlier application is deemed withdrawn after a set period. If you want to keep both applications, we need to look at a different approach.' },
            { q: 'Is there nothing I can do after one year?', a: 'You can file the improvement alone as a new application. But if the first application has already been published, that publication can be prior art, so the inventive step of the improvement must be reviewed separately.' },
            { q: 'Do I need to file if the improvement is only a small part change?', a: 'If the existing claims already cover it, you do not necessarily need to refile. It is best to compare the final product with the claims before deciding.' }
        ],
        recommend: [
            'Your product structure or performance changed after filing',
            'One year since your first filing is approaching',
            'You are unsure whether accelerated examination, a provisional application or a priority claim fits'
        ],
        services: [['/patent', 'Patent and utility model filing'], ['/startup', 'Startup IP strategy']]
    }
};
