// Situation guides (English) — Before Filing. Keys are the slugs in lib/situation-guides/before.js.
// Body markup is the same as the Korean guides (see lib/situation-guides.js).
module.exports = {
    'patent-search-kipris': {
        title: 'KIPRIS patent search: 5 steps to check whether your idea already exists',
        description: 'Five steps to check on KIPRIS, Korea’s free patent database, whether your idea is already patented: advanced search, the abstract field, * and + operators and keyword expansion. By patent attorney Junhyeok Lee of Unic Patent & Law Office in Incheon, Korea.',
        card: { q: 'Is my idea already patented?', a: 'You can run a first search yourself on KIPRIS. Before filing, a prior-art search tells you the chances of registration.' },
        body: `
!!“I searched and found nothing similar” often turns around once you change the search terms.!!
Even when a patent exists, a poorly built search query will miss it.

The question we hear most in consultations is “Can I get a patent for my idea?”
It is almost always followed by “I searched on Naver and the patent office website and found nothing similar.”

Here are five steps anyone can follow for a first search on KIPRIS, the free patent search site run by Korea’s Ministry of Intellectual Property (MOIP).

▌Step 1: Use “Advanced Search”, not the main search box

When you open KIPRIS (https://www.kipris.or.kr) you will see a large search box, but click “Advanced Search” at the bottom of the screen instead.
You can set conditions field by field, which makes the search much more precise.

▌Step 2: Check that Patent/Utility Model is selected

On the Advanced Search screen, check that “Patent/Utility Model” is selected by default.
If you want to search trademarks, click “Trademark” to switch to the trademark search screen.

▌Step 3: Put your keywords in “Abstract”, not “Title of Invention”

Which field you type your keywords into changes the results a lot.

[표]
| Search field | Result |
| Title of invention | Too narrow; you can easily miss similar patents |
| Abstract | Best for a first search (recommended) |
| Description / Claims | Too broad; many unrelated patents get mixed in |

▌Step 4: Build a query with * (AND) and + (OR)

On KIPRIS, AND is written as * and OR as +.
Say you are looking for “a system that recommends clothes using generative AI”.

✔ Basic: 인공지능*의류 (artificial intelligence * clothing)
✔ Add words with the same meaning: AI → (인공지능+AI), clothing → (의류+옷+남성복+여성복)
✔ Final query: (인공지능+AI)*(의류+옷+남성복+여성복)

!!Grouping different words with the same meaning with + is half the search.!!
Korean patent documents often use formal terms instead of everyday words, so enter as many expressions as you can think of. Remember that Korean patents are searched in Korean.

▌Step 5: Open the results one by one and read the abstract and drawings

Even “인공지능*의류” alone can return more than 100 results.
From here on it is manual work. Do not just skim the titles: open the abstract and representative drawing of each one and compare it with your idea.

▌Why go this far?

✔ You check whether the same technology is already patented.
✔ If there is a similar patent, you can judge whether your design can work around it.
✔ You get an early sense of whether your idea can be patented.

But a KIPRIS search is only a first check. A formal prior-art search that also covers foreign patents and papers takes experience in building search queries.
!!Checking registrability before you spend on filing is the cheapest thing you can do.!!
`,
        faqs: [
            { q: 'If KIPRIS shows nothing, can I get a patent?', a: 'Not necessarily. You may have missed it because of different search terms, and foreign patents, papers and products already on sale also count as prior art. Treat your first search as a reference only, and it is safer to get a prior-art search before filing.' },
            { q: 'How long does a prior-art search take?', a: 'It depends on the technical field and the scope of the search. If you send us a description or drawings of your idea when you consult us, we tell you the time and cost first.' },
            { q: 'If I explain my idea, could it leak?', a: 'Patent attorneys have a legal duty of confidentiality. If you need it, we can also sign a separate non-disclosure agreement before the consultation.' }
        ],
        recommend: [
            'You are not sure whether your idea is already patented',
            'You found a similar patent and want to know whether you can design around it',
            'You want to know the chances of registration and the cost before filing'
        ],
        services: [['/patent', 'Patent and utility model filing'], ['/price', 'Filing fees']]
    },

    'design-registration-before-launch': {
        title: 'Design registration: 4 things to decide before your product launch',
        description: 'If you are preparing a design registration before a product launch, first decide four things: the article, the drawings, partial design and secret design. Also covers how patents and designs differ, partial and full examination, and design rights versus copyright for character products.',
        card: { q: 'What should I file before launching my product?', a: 'Function and structure go to a patent or utility model; appearance goes to a design. We first decide whether you need both and which to file first.' },
        body: `
!!Even if the function is similar, a different appearance can be protected by registering a design.!!
But the scope of your right changes a great deal depending on which article and which drawings you file.

Business owners about to launch after long development often share the same worry.

> “As soon as we launch, a competitor will copy it. How do we stop that?”

If the structure or how it works is new, we look at a patent or utility model. If the outward appearance is new, we look at a design. If both are new, filing both gives you the strongest protection.

▌What do patents and designs protect?

[표]
| | Patent · Utility model | Design |
| What is protected | Technology (structure, method, function) | The outward appearance of an article (shape, pattern, color) |
| Key documents | Specification and claims | Drawings (photos) and the name of the article |
| Term | Patent: 20 years from filing; utility model: 10 years | 20 years from filing |

For example, for a water bottle with a new opening mechanism, the mechanism can be protected by a patent or utility model, and the bottle’s distinctive appearance by a design.

▌3 requirements for design registration

✔ Industrial applicability: the same article must be producible repeatedly.
✔ Novelty: the same or a similar design must not have been disclosed before filing.
✔ Not easily created: simply combining or slightly changing known shapes is not enough.

In particular, if you have already disclosed the design through a launch or social media, !!you must file within one year of disclosure and claim the novelty grace period.!!

▌4 things to decide before launch

① Which article will you file for?
A design right protects “the appearance embodied in an article”. If you filed a teddy bear character as a mouse pad, that design right will hardly stop the same character on a doll or shoes.

[표]
| | Design right (registered as a mouse pad) | Copyright (the character itself) |
| Unauthorized use on a mouse pad | Can be stopped | Can be stopped |
| Unauthorized use on dolls or shoes | Generally difficult | Can be stopped |
| When the right arises | On design registration | On creation |

If you plan several products with one character, consider design filings for the main products together with copyright protection.

② How will you prepare the drawings?
You need drawings that show the shape completely: front, rear, left and right side, top, bottom and perspective views.
The shape shown in the drawings is the scope of your right, so remove unnecessary patterns or lettering and let the core shape stand out.

③ File the whole article or only part of it?
If you only want to protect a distinctive part, you can file a partial design. This helps stop competitors from getting around your right by changing other parts.

④ Keep it secret until launch?
If you request a secret design, the content of the registered design can be kept unpublished for up to 3 years from registration. However, enforcing the right is partly restricted during the secret period.

▌Partial examination or full examination: which applies to your article?

[표]
| | Partial examination | Full examination |
| Applies to | Some articles whose trends change fast, such as clothing, fabrics, stationery and packaging containers | All other articles |
| What is examined | Mainly formalities and basic requirements | All requirements, including novelty |
| Advantage | Registered quickly | The right is more stable after registration |
| Caution | Relatively higher risk of later invalidation | Takes longer to register |

You do not choose which one applies. It is decided by the classification of the article you file.

▌Summary

The goal of a design registration is not the certificate but actually stopping competitors from copying you.
!!At the filing stage, anticipate what future copies will look like, and choose the article and drawings to match.!!
`,
        faqs: [
            { q: 'How long does design registration take?', a: 'Articles under partial examination are registered relatively quickly; articles under full examination take longer. If your launch is urgent, we can also look at accelerated examination. Tell us the article and we will give you an estimate.' },
            { q: 'How much does a design application cost?', a: 'At Unic Patent & Law Office, one design costs KRW 400,000 for filing and KRW 300,000 for registration (official fees and VAT separate). Individuals and SMEs can get official fee reductions.' },
            { q: 'Can I file with photos of a prototype?', a: 'Yes. But backgrounds, lettering and reflections in a photo can affect the scope of the right, so it is better to redraw them as drawings or clean up the photos before filing.' }
        ],
        recommend: [
            'You are about to launch and worry about copies',
            'You cannot decide whether to file a patent or a design first',
            'You plan several products using a character or pattern'
        ],
        services: [['/design', 'Design registration'], ['/patent', 'Patent and utility model filing']]
    },

    'patent-grace-period': {
        title: 'Patent grace period: you can still file within one year of disclosing your product',
        description: 'Even if you sold your product or showed it on social media or at an exhibition first, you can still file within 12 months of disclosure by claiming the grace period under Article 30 of the Korean Patent Act. Requirements, document deadlines and how to fix a missed claim.',
        card: { q: 'I already posted it on social media or started selling', a: 'Within one year of disclosure, you can still file by claiming the grace period. Bring the disclosure dates and materials.' },
        body: `
!!Even if you have started selling or posted on social media, you can file a patent within 12 months of the disclosure.!!
But miss it by a single day and your own product becomes prior art that blocks your own patent.

In principle, a patent can only be granted for an invention that has not been made public. So if you disclose it yourself before filing, that alone blocks registration.
In reality, crowdfunding, exhibitions and Instagram promotion often come before filing. This is where the grace period comes in.

▌What is the grace period?

{{Article 30 of the Korean Patent Act}} provides that if the person entitled to a patent disclosed the invention, or it was disclosed against that person’s will, the disclosure is not treated as prior art as long as the application is filed within 12 months of the disclosure.

Put simply, it is !!a system that, for one year, stops your own disclosure from blocking your own patent.!!

▌Requirements you must meet

[표]
| What to check | Details |
| Period | File within 12 months of the first disclosure |
| Who disclosed it | The applicant disclosed it, or it was disclosed against the applicant’s will |
| How to claim | State the grace period claim in the application |
| Supporting documents | Submit evidence of the disclosure within 30 days of filing |
| Not applicable | Publications under the law, such as a patent gazette or registration publication |

The “first disclosure” date matters. If you disclosed several times, the 12 months run from the earliest date.

▌What if you left it out when filing?

In the past, if you did not claim it at filing, that was the end. Since a 2015 amendment, there is a way to fix it.
If you pay a correction fee, you can submit the claim and supporting documents within the following periods.

✔ The period in which the specification can be amended
✔ Within 3 months of receiving a copy of the decision to grant (before registration)

So you can still add the grace period claim even after receiving an office action. But the application itself must be filed within 12 months.

▌Materials to prepare

✔ Materials showing the disclosure date: screenshots of social media posts, sales pages, crowdfunding pages, exhibition photos
✔ Materials showing that the person who disclosed it is the applicant
✔ Photos or explanations to compare what was disclosed with the invention you are filing

▌Summary

The grace period is a one-year second chance for those who think they are too late.
But other countries differ in the scope and length of their grace periods, so if you plan to go abroad, it is best to file before disclosure.
!!Once you have checked the disclosure date, work out how much time is left.!!
`,
        faqs: [
            { q: 'Is there nothing I can do if more than a year has passed since disclosure?', a: 'It is hard to get a patent for the disclosed invention itself. But if you have improved it since the disclosure, we can look at whether the improvements can be filed.' },
            { q: 'Someone else disclosed it first without my permission.', a: 'Even when it was disclosed against your will, you can claim the grace period if you file within 12 months. Gather evidence that you invented it first, such as development records, drawings and emails.' },
            { q: 'Can I also file abroad?', a: 'The scope and length of the grace period differ by country. After disclosure, foreign filing may be blocked, so decide which countries you want to enter and consult us first.' }
        ],
        recommend: [
            'You sold your product or showed it on social media or at an exhibition before filing',
            'You are unsure of the exact disclosure date and worry about the deadline',
            'You think you left out the grace period claim when filing'
        ],
        services: [['/patent', 'Patent and utility model filing'], ['/startup', 'Startup IP strategy']]
    },

    'design-novelty-exception': {
        title: 'Design novelty grace period: how to register a design that appeared on Instagram first',
        description: 'If your design appeared on Instagram or other social media before you filed, you can still file within 12 months of disclosure under the novelty exception in Article 36 of the Korean Design Protection Act. Three typical cases and the evidence you need.',
        card: { q: 'Someone posted my design on Instagram first', a: 'We check whether you can still file even though your own design has been made public.' },
        body: `
!!Even if your design was posted on Instagram before you filed, you can still file within 12 months.!!
There is one condition: evidence that the design is yours.

This is a consultation we really do get often from designers and creators.

> “Someone posted my design on Instagram first. Can I no longer file?”

In principle, only new designs that have not been disclosed can be registered. But there is an exception when the creator’s own design has been disclosed.

▌What is the novelty exception?

{{Article 36 of the Korean Design Protection Act}} provides that even if the design of a person entitled to registration has been disclosed, it is treated as not having lost novelty if the application is filed within 12 months of disclosure.
However, the exception does not apply to publications under the law, such as an official gazette.

▌Whoever posted it, all three cases have a chance

[표]
| Situation | Can you file? | What to prepare |
| A third party posted it without your consent | Yes, within 12 months | Thorough evidence that you created it |
| A third party posted it with your consent | Yes, within 12 months | How consent was given, plus creation records |
| A third party posted it under your name | Yes, within 12 months | Relatively easy to prove |

In every case the key is the same: !!you must be able to prove that the design belongs to the applicant.!!

▌Evidence that helps

✔ Design drafts and drawings (better if the file creation dates are visible)
✔ Prototype photos
✔ Records of the making process and work notes
✔ Mold or sample production requests and purchase orders
✔ Emails or messages in which the design was exchanged

▌How is this different from patents?

[표]
| | Patent | Design |
| Grace period | 12 months from disclosure | 12 months from disclosure |
| How disclosure happened | Distinguishes disclosure by you and disclosure against your will | No distinction |
| Proof | Prove it is the applicant’s invention and submit documents | Prove it is the applicant’s design |

▌Advice for the future

✔ When you disclose, do it under your own name, on your own website or social media if possible. It makes proof easier later.
✔ If someone else posted it, take a screenshot now and record the date.
✔ The 12 months are absolute. Once they pass, you cannot claim the exception.

▌Summary

The biggest reasons design registrations fail are “filing timing” and “lack of evidence”.
!!If you start by organizing the disclosure date and your creation records, there is a good chance it is not too late.!!
Even if registration is difficult, a creative design may still be protected by copyright.
`,
        faqs: [
            { q: 'When do the 12 months start?', a: 'From the first disclosure. If it was posted several times in several places, the earliest post counts, so you need to find the first post and check its date.' },
            { q: 'Should I ask the person who posted it to take it down?', a: 'You can ask for removal, but first take screenshots of the post and its date. They can be evidence of when it was disclosed.' },
            { q: 'Can I consult you if I am not in Incheon?', a: 'Yes. Email us your design files and screenshots of the posts, and we consult by phone or video from anywhere.' }
        ],
        recommend: [
            'Your design appeared on social media or a shopping site before you filed',
            'You disclosed your design yourself but have not filed yet',
            'You want to check whether your creation records are enough'
        ],
        services: [['/design', 'Design registration'], ['/dispute-transfer', 'IP disputes']]
    },

    'provisional-patent-application': {
        title: 'Provisional patent application: secure a filing date before your presentation',
        description: 'Even without a formal specification, you can secure a Korean patent filing date with a provisional specification. Accepted file formats, the 14-month amendment deadline and a domestic priority application within one year.',
        card: { q: 'My presentation is days away and I have no specification', a: 'Secure a filing date first with a provisional specification, then complete the formal specification within a year.' },
        body: `
!!If your investor pitch or exhibition is next week and you have no specification, secure the filing date with a provisional application first.!!
You can file with the slides or technical description you already have.

Sometimes your technology is not fully organized yet, but you have to show the idea first at an investor meeting, a partner meeting or an exhibition.
This is when you use a provisional application, more precisely a filing with a provisional specification.

▌What is a provisional application?

{{Article 42-2 of the Korean Patent Act}} lets you file with only a description of the invention, without claims.
That day is recognized as the filing date, so even if you present afterwards, your presentation will not block your own patent.

But a provisional application is not an “idea reservation”. It is a real patent application containing a description of the invention.
!!Only what is written in the materials you first file is recognized as of that date.!!

▌Which files can you submit?

Under a notice of Korea’s Ministry of Intellectual Property, you can submit files in the following formats.

✔ Hangul (hwp, hwpx), Word (doc, docx)
✔ PDF
✔ PowerPoint (ppt, pptx)
✔ Images (jpg, tif)

Papers, technical slides and prototype photos can be used. But if the internal structure or working principle is hard to see from photos alone, add explanatory sentences or drawings.

▌After a provisional application, there are two paths

A provisional specification alone cannot be examined. You must convert it into a formal one within the deadline.

[표]
| Method | Deadline | When to use |
| Amend the specification | Within 14 months of filing | When you only tidy up the wording and claims within what you first filed |
| Domestic priority application | Within 1 year of filing | When you add newly developed content |

An amendment cannot add new content beyond the original filing. If you do, it is rejected as “adding new matter”.
So to add new content, file a priority application within one year.

✔ Content written in the provisional application: recognized as of the provisional filing date
✔ Content newly added in the priority application: recognized as of the priority application date

If you do not submit claims within the 14-month deadline, the application is deemed withdrawn. If a third party requests examination, the deadline can come earlier.

▌How it works in practice

1) Organize the materials you have (slides, technical description) around the core and file a provisional application
2) Give your presentation, exhibit or meet investors
3) Within one year, file a domestic priority application that also covers your improvements

!!Keep the format light, but describe the technology in as much detail as possible. That is the key to a provisional application.!!
`,
        faqs: [
            { q: 'Does a provisional application speed up examination?', a: 'No. It only secures your filing date. To be examined you need claims and a request for examination, and for speed you apply separately for accelerated examination.' },
            { q: 'Is it the same as a US provisional application?', a: 'The purpose is similar but the systems are different. This guide explains the Korean provisional specification system. If you plan to file in the US, it is best to consult us about both from the start.' },
            { q: 'Does a provisional application cost as much as a formal one?', a: 'A provisional specification is less work to prepare, so the initial cost is lower. But you will pay later for the formal specification, so it is best to get a quote for the whole schedule.' }
        ],
        recommend: [
            'You have an investor pitch, exhibition or paper publication coming up',
            'You have the technology but not the time to prepare a specification',
            'You are wondering how to add improvements after a provisional application'
        ],
        services: [['/patent', 'Patent and utility model filing'], ['/startup', 'Startup IP strategy']]
    }
};
