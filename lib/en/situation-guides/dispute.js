// Situation guides (English) — Disputes. Keys are the slugs in lib/situation-guides/dispute.js.
module.exports = {
    'trademark-warning-letter': {
        title: 'Trademark infringement warning letter: 4 things to check before you sign anything',
        description: 'If you received a trademark infringement warning letter in Korea, check four things before signing any admission: the mark, the goods, prior use and use as a trademark. A cosmetics case and Korean Supreme Court precedent, explained by patent attorney Junhyeok Lee.',
        card: { q: 'I received a trademark infringement warning letter', a: 'Do not reply right away. If it is not use as a trademark, it may not be infringement. We first look at the scope of their right and whether it can be invalidated.' },
        body: `
!!Receiving a trademark warning letter does not mean infringement has been established.!!
The moment you sign an admission, you may close off the ways to fight back.

Recently, the owner of a business that had just started selling cosmetics sent us a phone photo of a warning letter. (Some details have been changed so that the client cannot be identified.)

> “We have only been selling for three weeks, and they want us to destroy everything and pay damages.”

The letter showed the registered mark “CERA BLOCK” alongside a screenshot of the cosmetics container from the client’s website. It made four demands.

✔ Stop using the mark and stop selling immediately
✔ Destroy all the products
✔ Submit a statement admitting infringement
✔ Pay damages or a royalty

Using this case, here are the four things to check before signing anything after a trademark warning letter.

▌Why shouldn’t you admit it right away?

Trademark infringement means using, without permission, a mark identical or similar to someone’s registered mark on identical or similar goods.
If it really is infringement, it can lead to an injunction, destruction, damages and in some cases criminal charges. Korea has also strengthened the rules so that wilful infringement can cost up to five times the damages.

So you should not take it lightly. But on the other hand, submitting an admission out of fear is also risky.

[표]
| If you admit right away | Result |
| Submit a statement admitting infringement | It becomes evidence against you in later negotiations or litigation |
| Destroy all your stock | The loss is locked in, even if there was room to argue |
| Pay the settlement they demand | Some people pay millions of won even after selling only a few units |

In short, !!unless the infringement is obvious, examine it before you admit it.!!

▌4 things to check before you sign

If you have received a warning letter, check the following four things in order.

① Are the marks identical or similar?
Put the registered mark and what you used side by side.

② Are the goods identical or similar?
Compare the designated goods of the registered mark with what you sell.

③ Were you using it first?
If you had been using it before they filed, see whether you can claim a prior use right under {{Article 99 of the Korean Trademark Act}}.

④ Was it used as a trademark, or as a description?
In this case, the fourth point decided the matter.

▌In the end, it came down to “use as a trademark”

A trademark is a sign that tells you which company a product comes from.
So even if the same letters appear on a product, it may not be infringement if they describe an ingredient or effect rather than serve as a brand. The Korean Supreme Court has ruled to the same effect.

[표]
| {{Supreme Court Decision 96Do1424, February 14, 1997}} (summary) |
| Even where another’s registered trademark is used, if it is not used to indicate source and so cannot be recognized as use of a trademark, it is not infringement of the trademark right. In deciding this, the relationship with the goods, the manner of use such as the position and size of the mark, how well known the registered mark is, and the user’s intent and circumstances of use must all be considered together. |

Put simply, the court looks at where, how large and whether it was used like a brand. The client’s product was labelled like this.

> PELD
> cerablock moisture cream

✔ The client’s own brand “PELD” was large, in the center of the front of the container.
✔ “cerablock” was not used alone, but small, in front of “moisture cream”.
✔ In the cosmetics industry, “cera” is commonly used to suggest ceramide, a moisturizing ingredient.

→ We concluded that consumers would read it as “a moisturizing cream from PELD”, and would hardly see “cerablock” as a brand.

▌Settled without a fight, but without admitting infringement

The client had no wish for a long lawsuit, and clearing out the sample stock was not a big burden. So we settled it like this.

[표]
| Response | Reason |
| Changed the wording in question going forward | To keep the dispute from growing |
| Cleared the test stock within a manageable limit | The business loss was small |
| Did not submit an admission of infringement | It had been used as descriptive wording |
| Sent a reply explaining the manner of use, sales period and quantity | So the other side could not demand excessive damages |

Frankly, in cases like this, neither “always fight” nor “always admit” is the right answer.
Finding the most realistic line, looking at the size of the business and the costs together, is the patent attorney’s job.

▌Summary

A trademark warning letter is only the other side’s claim, not a court’s judgment.
Do not sign any statement until you have checked these four things: the mark, the goods, prior use and use as a trademark. !!Once you have admitted something in writing, it is hard to take back.!!
`,
        faqs: [
            { q: 'By when must I reply to the warning letter?', a: 'The deadline in the letter was set by the other side, not by law. But ignoring it can lead to a lawsuit or criminal complaint, so it is good to send at least a reply saying you are reviewing it within the deadline.' },
            { q: 'What should I prepare for a consultation?', a: 'The original warning letter, product photos (front, back and packaging), screenshots of your website and sales pages, and the date you started selling and the quantity sold. With these four, we can set a direction at the first consultation.' },
            { q: 'Can I get a consultation if I am not in Incheon?', a: 'Yes. Just email us the warning letter and photos, and we consult by phone or video from anywhere.' }
        ],
        recommend: [
            'You received a trademark infringement warning letter or certified letter',
            'The other side demands a settlement or an admission, and you are not sure it is infringement',
            'You want to check in advance whether wording on your product resembles someone’s trademark'
        ],
        services: [['/dispute-transfer', 'IP disputes'], ['/trademark', 'Trademark registration']]
    },

    'employee-filed-company-invention': {
        title: 'A former employee filed your company’s invention as a patent: 3 things to check first',
        description: 'If a former employee filed your company’s invention under their own name, first ask whether it is a filing by a non-entitled person. Employee invention assignment rules, co-inventors’ rights and the identity of the invention, explained by patent attorney Junhyeok Lee.',
        card: { q: 'A former employee filed our company’s invention', a: 'A filing by a non-entitled person is a ground for rejection and invalidation, and the rightful owner has procedures to take the right back.' },
        body: `
!!A filing by a former employee is not automatically a filing by a non-entitled person.!!
It turns on whether the right to the invention had already passed to the company before the employee left.

In patent consultations we often get questions like this.

> “This invention was developed at our company, but a former employee filed a patent under their own name. Can we invalidate it?”

▌What is a filing by a non-entitled person?

{{Article 33(1) of the Korean Patent Act}} provides that the person who made the invention, or their successor, has the right to obtain a patent.
If someone who is neither the inventor nor a successor files someone else’s invention under their own name, it is a filing by a non-entitled person.

Even if it has already been registered, it is a ground for invalidation under {{Article 133(1)(ii) of the Korean Patent Act}}, so the rightful owner can seek invalidation.

▌Check ① Did your company have employee invention assignment rules?

[표]
| Situation | Rightful owner |
| The right passed to the company under assignment rules or an assignment contract | The company (the inventor is the employee, but the applicant is the company) |
| No assignment rules and no separate agreement | In principle, the employee who actually made the invention |

!!The right does not pass to the company just because the company paid for development or the invention was made at work.!!
The Korean Supreme Court has also indicated that, without advance assignment rules or a separate agreement, you must look at whether there are clear circumstances showing the employee transferred the right to the company.

Without rules, circumstances that may favor the company include:

✔ Whether the employee filed an invention disclosure and acted on the premise that the company would take over the right
✔ Whether they cooperated in preparing applications or assignment documents in the company’s name
✔ Whether the company paid all filing and patent costs
✔ Whether there was a practice of transferring several inventions to the company in the same way
✔ Whether they knew of filings in the company’s name and did not object for a long time
✔ Whether they received employee invention compensation

But having some of these does not by itself establish assignment; all the circumstances are weighed together.

▌Check ② Who were the co-inventors?

If employees A, B and C developed it together and it was not assigned to the company, the three share the right jointly.

✔ If A filed alone: in principle not allowed, unless A acquired B’s and C’s rights.
✔ If the CEO, who did not contribute to the invention, filed in their personal name: holding the position of CEO or largest shareholder gives no right, so it can be a filing by a non-entitled person.
✔ If the right had already passed to the company and A, B and C filed together: that is also a filing by a non-entitled person.

▌Check ③ Is it the same invention?

Even if the company is the rightful owner, if the patent filed by the former employee is a separate invention different from the company’s, a filing by a non-entitled person is hard to establish.
!!So comparing how similar the company’s invention and the patent in question are is the second key battleground.!!

▌Materials to gather right now

✔ Employee invention rules, employment contracts, assignment contracts
✔ Lab notebooks, meeting minutes, design files (with visible dates)
✔ The former employee’s duties and records of their involvement in development
✔ The publication or registration gazette of the patent in question

If your company has no employee invention rules, setting them up now is the surest way to prevent the next dispute.
`,
        faqs: [
            { q: 'Can we take back a patent filed by a non-entitled person in the company’s name?', a: 'The rightful owner can remove the patent through an invalidation trial or, if the requirements are met, have it transferred through a claim for transfer of the patent right. Which is better depends on the identity of the invention and your business situation.' },
            { q: 'What if it is still pending?', a: 'If it is under examination, you can submit information to the examiner showing it was filed by a non-entitled person. We also look at the company filing directly as the rightful owner.' },
            { q: 'How do we set up employee invention rules?', a: 'You create rules covering when rights are assigned, the compensation standard and the disclosure procedure, then go through an employee consent process. We can prepare a draft suited to the size of your company.' }
        ],
        recommend: [
            'Your company found a former employee or partner filed a patent on your technology',
            'Your company has done R&D without employee invention rules',
            'It is unclear who owns an invention developed jointly'
        ],
        services: [['/dispute-transfer', 'IP disputes'], ['/startup', 'Startup IP strategy']]
    },

    'indirect-patent-infringement': {
        title: 'Patent infringement just for selling parts or consumables? 2 tests for indirect infringement',
        description: 'Selling only parts or consumables, such as pen refills, compatible cartridges or hair iron covers, can be indirect patent infringement. Two tests under Article 127 of the Korean Patent Act and Supreme Court precedent, explained by patent attorney Junhyeok Lee.',
        card: { q: 'I only sold parts, but they say it is patent infringement', a: 'Indirect infringement has its own conditions. We start by looking at what the part is used for.' },
        body: `
!!Even when the patent covers the finished product, selling a part used only in that product can be infringement.!!
On the other hand, a part that is normally used in other products is likely not infringement.

We recently received this question.

> “We only make and sell pen refills. Do we infringe a patent on the whole pen?”

Compatible printer cartridges and covers for hair irons raise the same issue.

▌First, a part alone rarely “directly” infringes

Under {{Article 97 of the Korean Patent Act}}, infringement depends on whether every element of a claim is present.
If the claim is “a pen comprising a body, a push mechanism, a spring and a refill with a specific coupling structure”, a refill alone has no body, push mechanism or spring, so direct infringement is hard to establish.

▌But “indirect infringement” must be checked separately

{{Article 127 of the Korean Patent Act}} treats as infringement acts such as producing or selling, as a business, an article used only to produce the patented product.
Even without making the finished product, selling a dedicated part used only in that patented product can be indirect infringement.

▌Test ① Does it have another practical use?

A general-purpose part that can be fitted as is and used normally in various non-infringing products is hard to see as a dedicated article.
But the Korean Supreme Court holds that the other use must be an economic, commercial and practical one. A use that is only theoretically possible or briefly experimental is not enough. ({{Supreme Court Decision 2007Hu3356, September 10, 2009}})

→ A part that fits other products only after forced modification is assessed differently from one that fits as is.

▌Test ② Does the part mesh exactly with an element of the claim?

If the body’s coupling part is A and the part’s matching coupling part is a, the more the structure is one where a fits into A, the more likely the part is a dedicated article.

✔ A groove in the body and a protrusion on the part
✔ A slit in the body and an insert piece on the part
✔ A catch in the body and a step on the part
✔ Fastening points made at specific positions and spacing

▌How the precedents split

[표]
| Case | Conclusion | Reason |
| Photosensitive drum cartridge for laser printers ({{Supreme Court Decision 98Hu2580, January 30, 2001}}) | Indirect infringement found | Essential element of the invention, no other use, a consumable meant to be replaced, sold separately by the patentee |
| Film for an automatic certificate laminating device ({{Supreme Court Decision 2000Da27602, November 8, 2002}}) | Indirect infringement denied | Being a consumable needed for the device was not enough to make it a dedicated article |

▌What about pen refills and hair iron covers? (hypothetical examples for illustration)

✔ A standard-size refill used in many pens → may be hard to see as a dedicated article.
✔ A refill that fits only the special coupling structure of the patented pen → indirect infringement must be considered.
✔ If the patent is “a hair iron in which a groove in the heating plate engages a protrusion inside the cover”, and your cover has no protrusion and also fits ordinary hair irons → grounds to see indirect infringement as unlikely.

▌Check before launch

If your business is in parts or consumables, look at the following together.

✔ Direct infringement (including infringement by equivalents)
✔ Indirect infringement
✔ Design infringement
✔ Patent exhaustion, and the distinction between repair and remanufacture

!!Do not decide on “is it a dedicated article?” alone. Look at the claims, the coupling structure and other uses together.!!
`,
        faqs: [
            { q: 'I received an indirect infringement warning letter. Should I stop selling?', a: 'Before stopping, first check the claims of their patent and the other uses of your part. If there are grounds that it is a general-purpose article, you may be able to keep selling while you reply.' },
            { q: 'We are developing a new compatible part. Can we check in advance?', a: 'Yes. Before launch, a freedom-to-operate (FTO) search finds the relevant patents and analyzes the risk of infringement. If it is done at the design stage, we can also find ways to design around them.' },
            { q: 'Can I get a consultation if I am not in Incheon?', a: 'Yes. Send us the warning letter, the patent number and product photos, and we consult by phone or video from anywhere.' }
        ],
        recommend: [
            'Your company makes and sells compatible parts or consumables',
            'You received a patent infringement warning over parts sales',
            'You want to stop other companies from selling parts for your finished product'
        ],
        services: [['/dispute-transfer', 'IP disputes'], ['/patent', 'Patent and utility model filing']]
    }
};
