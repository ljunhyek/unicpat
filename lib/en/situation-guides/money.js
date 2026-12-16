// Situation guides (English) — Funding & Startups. Keys are the slugs in lib/situation-guides/money.js.
// 'incheon-filing-cost-support'(인천 지원사업 안내)는 영어 사이트에서 정부지원사업을 빼기로 해서 영어판을 두지 않음 (2026-12-16).
module.exports = {
    'kibo-patent-financing': {
        title: 'Getting KIBO technology guarantee funding with patents: 4 things the evaluation looks at',
        description: 'Patents give you evidence of your technology in a technology evaluation by the Korea Technology Finance Corporation (KIBO). Who can use it, what to submit, joint guarantees, and the four things a patent valuation looks at.',
        card: { q: 'Can I get policy funding with my patents?', a: 'In a KIBO evaluation, patents are evidence of your technology. We prepare your rights with the evaluation in mind.' },
        body: `
!!If you have the technology but not the funds, patents are the strongest evidence in a KIBO evaluation.!!
But “just get it registered” is not enough. You need to prepare for what the evaluation looks at.

Early-stage startups and SMEs often have the ideas and technology but lack the money for product development and marketing.
A common route is a guaranteed loan after a technology evaluation by the Korea Technology Finance Corporation (KIBO), a Korean public guarantee institution.

▌Who can use it?

✔ SMEs and startups with technology
✔ People planning to start a business can also apply
✔ Companies with patents filed or registered have an advantage in the technology evaluation

!!A registered patent shows your technology objectively, which helps in the evaluation.!!
Submitting a patent evaluation report or valuation materials helps the review further.

▌What do you prepare?

✔ A business plan: specifically, what products the patented technology leads to and how much revenue it can bring
✔ Patent certificates or application documents, and patent evaluation materials
✔ Financial statements and business registration documents

The guarantee limit, ratio and interest rate depend on the company’s technology evaluation result and situation. The higher the evaluation, the larger the limit you can expect.

▌What about the CEO’s joint guarantee?

This is what business owners worry about most.
For policy funds, there is a system that exempts a corporation’s representative from a joint guarantee, so if the funds were used properly you may not be liable even if the business does not go well.
!!But using the funds for personal purposes can create liability, so keep thorough records of how they are used.!!
Be sure to check the specific exemption conditions when you consult KIBO.

▌4 things a patent valuation looks at

[표]
| Factor | How to prepare |
| Breadth of the scope of the right | Broad claims that apply to several products and technologies |
| Claim structure | Varied and specific independent and dependent claims |
| Product sales and technology contribution | Evidence that the patented technology is tied to actual sales |
| Patent portfolio | Several related patents grouped together rather than one |

▌Summary

A patent is not just a right; it is an intangible asset that can bring in funding.
But these conditions are set at the time of filing. The specification needs to describe broad claims, various embodiments and possible applications in enough detail to carry weight later in an evaluation.
If you plan to raise funds, prepare with your patent attorney from the filing stage.
`,
        faqs: [
            { q: 'Can I get a KIBO evaluation with only a pending application?', a: 'A pending patent can also show your technology. But a registered patent is more objective evidence, so if the timing works, we also look at speeding up registration with accelerated examination.' },
            { q: 'Where do I get a patent valuation?', a: 'From technology evaluation institutions or bodies such as the Korea Invention Promotion Association, and sometimes the cost can be reduced through support programs. We explain the right valuation method for your purpose at the consultation.' },
            { q: 'Can foreign-owned companies in Korea use this?', a: 'Eligibility depends on KIBO’s criteria for the company. Tell us about your company and plans, and we will help you prepare the patent side and point you to what to check with KIBO.' }
        ],
        recommend: [
            'Your company has technology but needs funds for development and commercialization',
            'You want to put your patents in order before a KIBO evaluation',
            'You are a founder planning patent filings with fundraising in mind'
        ],
        services: [['/startup', 'Startup IP strategy'], ['/patent', 'Patent and utility model filing']]
    }
};
