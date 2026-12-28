// Case detail pages (English) — /en/cases/:slug. Keys are the slugs in lib/case-details.js.
// Facts come only from KIPRIS records and the firm's own posts. No client names or application/registration numbers; dates to the month only.
// related links (Korean blog posts) are not shown on the English site.
module.exports = {
    'unmanned-store': {
        title: 'Turning unmanned store ideas into patents, without an electronics background',
        description: 'A former software developer’s four unmanned store ideas were filed separately by function, resulting in 3 registered patents and 1 registered utility model.',
        lead: 'A CEO with a software development background came to us with ideas for running an unmanned store. We turned each idea into a technical structure and, instead of filing them as one, filed them separately by function. The result: 3 patents and 1 utility model.',
        facts: [
            ['Rights', '3 patents · 1 utility model'],
            ['Field', 'Unmanned stores · Self-checkout'],
            ['Filed', 'March 2019 – November 2021'],
            ['Registered', 'January 2020 – March 2023 (all 4 still in force)']
        ],
        timeline: [
            ['2019.03', 'Filed an adult verification system for unmanned stores'],
            ['2019.06', 'Filed an unmanned sales device for frozen and chilled goods'],
            ['2020.01', 'Patent registered for the frozen and chilled unmanned sales device'],
            ['2020.02', 'Patent registered for the adult verification system'],
            ['2021.05', 'Filed a hybrid barcode/RFID self-checkout system'],
            ['2021.11', 'Filed a utility model for a kiosk that prevents forgotten cards'],
            ['2022.03', 'Patent registered for the hybrid self-checkout system'],
            ['2023.03', 'Utility model registered for the forgotten-card kiosk']
        ],
        blocks: [
            { h: 'Background', p: [
                'The CEO had a background in software development. They had several ideas for unmanned stores, but without hardware or electronics knowledge, putting them into patent documents seemed overwhelming.',
                'What we heard at the first consultation was not a finished technical description but operating ideas: “an unmanned store would be easier with something like this.” So we started by working out together, for each idea, what device measures what and in what order it makes decisions.'
            ] },
            { h: 'Splitting the ideas into separate rights by function', p: [
                'Instead of bundling the four ideas into one application, we drafted each as an independent invention. If one is rejected, the others survive, and if competing products appear later, there are several rights to enforce.'
            ], cards: [
                ['Adult verification', 'Using mobile identity verification and a fingerprint, the system checks information stored on the device and determines whether a customer is an adult without connecting to a separate server. Fingerprint matching and short-range wireless communication provide two-step verification.', 'Patent'],
                ['Unmanned frozen and chilled sales', 'A weight sensor inside the freezer measures the change in weight when a product is taken out, and payment goes through if it matches the weight of the product read by barcode. Only a sensor and reader need to be added to an existing freezer, so the structure is simple.', 'Patent'],
                ['Hybrid self-checkout', 'A system that handles self-checkout using barcodes and RFID together.', 'Patent'],
                ['Forgotten-card kiosk', 'If a card is still inserted after payment, a distance sensor and LED alert the customer so they do not leave it behind. Because it centers on structure, it was filed as a utility model.', 'Utility model']
            ] },
            { h: 'Result', p: [
                'From 2020 to 2023, 3 patents and 1 utility model were registered one after another, and all remain in force. The client now protects the whole way it runs unmanned stores, from adult verification to unmanned sales, self-checkout and kiosks, with several rights.'
            ] }
        ],
        quote: 'As a former software developer with little electronics knowledge, I asked Unic Patent & Law Office to turn my various unmanned store ideas into patents, and the patents were registered.',
        lessons: [
            'It is fine if you lack technical knowledge. The patent attorney works with you to break your idea down into devices, measurements and decision steps.',
            'If you have several ideas, filing them separately by function makes your rights broader and stronger.',
            'For a device with a relatively simple structure, a utility model can be a good choice.'
        ],
        services: [['/patent', 'Patent and utility model filing']]
    },

    'microplastic-patent-utility': {
        title: 'A patent and a utility model from one application',
        description: 'A density separation device for measuring microplastics was filed; the measuring method was registered as a patent, and the rejected device claims were divided out and converted into a registered utility model.',
        lead: 'It was a measuring device that looked simple. Because experimental data had been included at filing, even after the device claims were rejected, we used a divisional application and conversion to register a utility model as well: two certificates from one application.',
        facts: [
            ['Rights', '1 patent · 1 utility model'],
            ['Field', 'Environmental analysis · Microplastic measurement'],
            ['Filed', 'Patent October 2023 · Utility model January 2024 (divisional)'],
            ['Registered', 'Patent March 2024 · Utility model April 2025']
        ],
        timeline: [
            ['2023.10', 'Filed the measuring device and method as one patent application, with a request for accelerated examination'],
            ['Examination', 'Device claims rejected; method claims found allowable'],
            ['2024.01', 'Device claims filed as a divisional application and converted into a utility model'],
            ['2024.03', 'Patent registered with only the method claims'],
            ['2025.04', 'Utility model registered after the differences were explained with experimental data']
        ],
        blocks: [
            { h: 'Background', p: [
                'A testing and analysis institution had built a density separation device to count microplastics in samples more accurately. On close inspection, the device looked simple and used common valves. A patent seemed difficult.',
                'But a prior-art search found no identical device. Most existing devices were bulky, so many particles stuck to the tube walls, lowering measurement precision. This device reduced the tube diameter and height to cut the wall contact area, and so achieved higher precision.'
            ] },
            { h: 'Filing strategy: device and method together, with data from the start', p: [
                'The first claims (1–3) described the device structure, and the later claims (4–7) described the method of settling particles with the device and counting them.',
                'We also asked the client for real test results and put them into the specification as embodiments: data showing how precision changes with tube diameter and how performance differs by compound. This data later became the key evidence in examination.'
            ] },
            { h: 'Examination and our response', p: [
                'As expected, the examiner rejected the device claims (1–3) and found the method claims (4–7) allowable. Rather than give up, we split the case in two.'
            ], steps: [
                ['Register the original application with the method only', 'We kept only the allowable method claims and deleted the device claims, and the patent was registered in March 2024.'],
                ['Divide the deleted device claims into a utility model', 'The deleted device claims were filed as a divisional application, converted into a utility model and examined again.'],
                ['Explain the difference with test data', 'In our response we explained in detail, using the test results included at filing, that reducing the tube diameter increases precision, and the utility model was registered in April 2025.']
            ] },
            { h: 'Result', p: [
                'Starting from one application, the measuring method was registered as a patent and the separation device as a utility model. People usually think of only one path, a patent or a conversion to a utility model, but using a divisional application and conversion together can secure both rights.'
            ] }
        ],
        lessons: [
            'Put experimental data that shows performance into the specification at filing. It cannot be added later.',
            'If you claim both the device and the method, you can keep a right through one even if the other is rejected.',
            'A partial rejection is not the end. Divisional and converted applications let you fight again for the rejected part.'
        ],
        services: [['/patent', 'Patent and utility model filing']]
    },

    'cheonsusam-trademark': {
        title: 'Protecting the “Cheonsusam” brand with six trademarks',
        description: 'The ginseng and red ginseng health food brand “Cheonsusam” was filed together with its extended product name and a name combined with the company name, and all 6 trademarks were registered.',
        lead: 'When launching a health functional food brand, the client protected not just the main name but the names it would use later, all at once. Three names were filed on the same day, and all 6 applications were registered.',
        facts: [
            ['Rights', '6 trademarks'],
            ['Field', 'Health functional food (Class 5)'],
            ['Filed', 'December 2023 (6 on the same day)'],
            ['Registered', 'May 2025']
        ],
        timeline: [
            ['2023.12', '“Cheonsusam”, “Cheonsusam Plus” and a name combined with the company name filed, 2 applications each, 6 in total'],
            ['2025.02', 'Published for opposition'],
            ['2025.05', 'Decision to register and registration']
        ],
        blocks: [
            { h: 'Background', p: [
                'The client was launching a health functional food brand made from ginseng and red ginseng. Besides the main name “Cheonsusam”, it planned to use “Cheonsusam Plus” for premium products and a name with the company name in front.',
                'If only the main name is registered, someone else could file names like “○○ Cheonsusam” or “Cheonsusam ○○” first and block the names of future products.'
            ] },
            { h: 'What we did', steps: [
                ['Group the names you will use', 'We listed the names in use now and those coming soon, and filed all three names on the same day: 2 applications for each name, 6 in total.'],
                ['Make the designated goods specific', 'A trademark is effective only for the goods listed at filing. Instead of a broad term like “food”, we listed the actual products one by one, such as “health functional food mainly made of ginseng”, “… mainly made of red ginseng” and “… mainly made of wild-simulated ginseng”.'],
                ['Set limits on ingredient wording', 'Because the name contains “sam” (ginseng), we limited the designated goods with wording such as “limited to those using Korean ginseng”. Marks that could mislead about ingredients or quality can be rejected, so making the scope clear is the safe approach.']
            ] },
            { h: 'Result', p: [
                'After publication in February 2025, all 6 trademarks were registered that May. With both the main name and the extended product names registered, the brand can grow without worrying about its names.'
            ] }
        ],
        lessons: [
            'Filing not only the name you use now but also the extended names you will use soon keeps your brand from being blocked as it grows.',
            'List the goods you will actually sell, specifically. A trademark right covers only the goods listed.',
            'For names that suggest ingredients, origin or effects, limit the scope of the designated goods to reduce the risk of rejection.'
        ],
        services: [['/trademark', 'Trademark filing and registration']]
    },

    'wine-drip-ring-design': {
        title: 'A ring that catches wine drips, protected as a design',
        description: 'A household product that wraps around the neck of a wine bottle and absorbs drips was filed as a design and registered in about 10 months.',
        lead: 'The product started from a small annoyance: after pouring wine, drops left at the mouth of the bottle run down its side. The structure is simple, but the shape is the product, so we filed it as a design and it was registered in about 10 months.',
        facts: [
            ['Rights', '1 design'],
            ['Field', 'Household goods · Wine accessories'],
            ['Filed', 'February 2023'],
            ['Registered', 'December 2023 (about 10 months)']
        ],
        timeline: [
            ['2023.02', 'Design filed (7 drawings, 2 reference photos of the product in use)'],
            ['2023.11', 'Decision to register'],
            ['2023.12', 'Design registered']
        ],
        blocks: [
            { h: 'What is the product?', p: [
                'After pouring wine, drops left at the mouth of the bottle run down the outside and stain tablecloths and labels. This product wraps once around the neck of the bottle, fastens with a magnet inside, and absorbs the drops with suede on the inside.',
                'The outer layer is waterproofed synthetic fabric, the lining is suede, and it is held in place by a magnet.'
            ] },
            { h: 'Why a design rather than a patent?', p: [
                'The idea of wrapping the neck to absorb drops is structurally simple, so it could have been hard to explain the difference from similar products as technology. The product’s form when wrapped, however, was clearly different from other products.',
                'A design right protects the shape, pattern and color of an article. So we made the combination of this product’s shape and pattern the point of the creation and filed it as a design.'
            ] },
            { h: 'Preparing the drawings is defining the right', p: [
                'For a design, the drawings, not a specification, define the scope of the right. So we prepared them carefully.'
            ], steps: [
                ['Seven views', 'We included a perspective view showing the whole product plus front, rear, left, right, top and bottom views.'],
                ['Marking the seams', 'Seams in the drawings were marked separately with dashed lines to make clear what is part of the design.'],
                ['Reference photos of use', 'Photos of the ring fitted on a wine bottle, from the front and from above, were attached as reference drawings so anyone can see at a glance what the article is.']
            ] },
            { h: 'Result', p: [
                'Filed in February 2023, it received a decision to register in November and was registered as a design in December. Now, if someone else makes and sells a product with the same or a similar shape, the design right can stop them.'
            ] }
        ],
        lessons: [
            'Even if the function is simple, a distinctive shape can be protected by a design registration.',
            'For a design, the drawings are the scope of the right. Prepare views from every direction and show the product in use.',
            'If you disclosed the product first through a launch or social media, file within one year of disclosure and claim the grace period.'
        ],
        services: [['/design', 'Design filing and registration']]
    },

    'telecom-clamp-utility-design': {
        title: 'A small installation part, protected twice by a utility model and a design',
        description: 'Installation parts made by a telecom equipment company were registered separately: the structure as a utility model and the appearance as a design.',
        lead: 'These were small parts used on site to install telecom equipment. The structure that fixes a part to a wall was registered as a utility model, and the shape of a clamp that holds several splitters at once as a design.',
        facts: [
            ['Rights', '1 utility model · 1 design'],
            ['Field', 'Telecom equipment · Installation parts'],
            ['Filed', 'Utility model August 2023 · Design April 2025'],
            ['Registered', 'Utility model July 2025 · Design August 2025']
        ],
        timeline: [
            ['2023.08', 'Utility model filed for an eye bolt / eye nut fixing system'],
            ['2025.04', 'Design filed for a multi-clamp for splitters'],
            ['2025.07', 'Utility model registered'],
            ['2025.08', 'Design registered (about 4 months after filing)']
        ],
        blocks: [
            { h: 'Background', p: [
                'A telecom equipment installation company had made its own parts to make installing equipment on site easier. The first thing the CEO asked at the consultation was: “How do we stop others from copying this exactly?”',
                'The parts were small and simple. We found no similar technology in Korea, but because they were simple applied structures, we had to keep in mind that similar products might exist abroad.'
            ] },
            { h: 'Structure as a utility model, shape as a design', p: [
                'Judging that one right alone could not protect everything, we divided what to protect.'
            ], cards: [
                ['Eye bolt / eye nut fixing system', 'A structure that fixes equipment firmly to a wall or building by attaching a bolt and nut (or bolt and bolt, or nut and nut) to both sides of the head. Because it is a structure that performs a function, it was filed as a utility model.', 'Utility model'],
                ['Multi-clamp for splitters', 'A clamp that fixes several telecom cable splitters of different shapes at once. Its appearance itself is distinctive, so it was filed as a design.', 'Design']
            ] },
            { h: 'Why protect them separately?', p: [
                'A utility model protects the structure and function of a part. But if it is registered together with the bolts or other fittings used for installation, the right may cover only the whole “part + fitting” combination, narrowing its scope.',
                'A design protects the part’s appearance as it is. There tends to be less prior material to compare, so registration is relatively fast; in this case it took about 4 months. Even for a part too simple to protect as technology, products that copy its shape can be stopped.'
            ] },
            { h: 'Result', p: [
                'The utility model was registered in July 2025 and the design in August. With the fixing structure protected by a utility model and the clamp’s shape by a design, copying became much harder.',
                'A utility model lasts 10 years from filing and a design 20 years. Another reason to file both is that the design right can still be used against copies after the utility model expires.'
            ] }
        ],
        lessons: [
            'If both the structure and the shape are distinctive, file a utility model (or patent) and a design together.',
            'Registering a part together with its installation fittings can narrow the right. Back up the part itself with a design.',
            'Designs last longer, so they can stop copies even after a utility model expires.'
        ],
        services: [['/patent', 'Patent and utility model filing'], ['/design', 'Design filing and registration']]
    },

    'toc-sensor-patent-dispute': {
        title: 'A competitor appeared 10 years later, and one well-drafted patent held',
        description: 'More than 10 years after registration, a patent on a total organic carbon (TOC) analyzer was defended in a scope confirmation trial, an invalidation trial and at the Patent Court, winning every round.',
        lead: 'The patent covered an analyzer that measures organic pollution in water. More than 10 years after registration, a competitor launched a similar product, and the dispute went through trials and the Patent Court. We won every round. The reaction conditions and embodiments carefully written into the specification at filing decided the outcome.',
        facts: [
            ['Rights', '1 patent (still in force)'],
            ['Field', 'Water analysis · Total organic carbon (TOC) measurement'],
            ['Filed · Registered', 'Filed June 2010 · Registered February 2011'],
            ['Dispute', 'Won 2 trials and 2 Patent Court cases']
        ],
        timeline: [
            ['2010.06', 'Patent filed for a TOC analysis method and device using two oxidation methods in one reactor'],
            ['2011.02', 'Patent registered without an office action'],
            ['2022.11', 'Petition for an (affirmative) scope confirmation trial against the competitor’s product'],
            ['2023.07', 'Decision in the scope confirmation trial'],
            ['2023.09', 'Competitor petitions for invalidation of the patent'],
            ['2024.04', 'Decision in the invalidation trial'],
            ['2024.09', 'Patent Court judgments in both cases; the other side gives up an appeal'],
            ['Outcome', 'Patent maintained; the other side pays a settlement of KRW 400 million']
        ],
        blocks: [
            { h: 'What was the technology?', p: [
                'It is a total organic carbon (TOC) analyzer that measures how much organic matter is in water. The two oxidation methods in use had different pH, heating temperatures and oxidation conditions, making them hard to use together in one reactor.',
                'The client, an SME, found a way to combine the two methods in one reactor. At the consultation we heard the pH, temperature, oxidation and ozone generation conditions of both methods in detail, and on that basis we set out the reaction formulas and reaction sequence that make it work in one reactor, describing them in the specification with real embodiments.'
            ] },
            { h: '10 years later, the competitor fought back', p: [
                'More than 10 years after registration, a competitor launched a similar product. The client petitioned for a scope confirmation trial to confirm that the competitor’s product fell within the patent, and the competitor responded with an invalidation trial to eliminate the patent. Both cases went on to the Patent Court.'
            ], cards: [
                ['Competitor’s argument ①', 'Anyone in this field could easily combine the two methods.', 'Invalidity claim'],
                ['Competitor’s argument ②', 'The two methods have different reaction conditions, so they cannot be combined in the first place.', 'Invalidity claim']
            ] },
            { h: 'The specification had the answers', steps: [
                ['Rebutting “anyone could do it”', 'It was already known that each method had low sensitivity to certain substances, but the patented technology showed high sensitivity to both. This was already explained with data and embodiments in the specification.'],
                ['Rebutting “they cannot be combined”', 'The design lets one method’s conditions dominate early in the reaction and the other’s later on. Using the reaction formulas and time conditions written in the specification, we proved that two reactions with different conditions can proceed together in one system.'],
                ['Won at every stage', 'Both the IP Trial and Appeal Board and the Patent Court ruled for the client, and the competitor gave up an appeal to the Supreme Court.']
            ] },
            { h: 'Result', p: [
                'The competitor paid a settlement of KRW 400 million and ended the dispute. The patent was not invalidated and is still registered, so the client keeps its exclusive right to the measuring device.',
                'It was not simply “getting registered”. Writing the technology’s differences and reaction conditions into the specification, with evidence, from the time of filing created hundreds of millions of won in value in a dispute more than 10 years later.'
            ] }
        ],
        lessons: [
            'For a combined technology, describe specifically why combining the existing technologies was difficult and how you overcame it.',
            'Experimental data and embodiments are the strongest evidence not only at registration but in a dispute 10 years later.',
            'Claims should reflect the technical structure, working principle and conditions such as reaction conditions to make the right robust.'
        ],
        services: [['/patent', 'Patent and utility model filing']]
    },

    'construction-permit-software': {
        title: 'Permit paperwork that took months, turned into software patents',
        description: 'The core algorithms of a program that automatically generates construction permit consultation documents were drawn out and registered as software patents.',
        lead: 'The program automatically generates the permit consultation documents needed for road and civil engineering work. We found the core algorithms in a huge body of source code and databases, turned them into patents, and got them registered past an office action.',
        facts: [
            ['Rights', '2 patents (still in force)'],
            ['Field', 'Construction permits · Software'],
            ['Filed', 'October 2017 · February 2018'],
            ['Registered', 'June 2018 (both)']
        ],
        timeline: [
            ['2017.10', 'Patent filed for a method of automatically generating construction permit consultation documents'],
            ['2018.02', 'Patent filed for a method and system of automatically generating land maps by land characteristics'],
            ['Examination', 'Office action on the first application citing 3 prior patents → arguments and amendments submitted'],
            ['2018.06', 'Both patents registered']
        ],
        blocks: [
            { h: 'Background', p: [
                'Road or civil engineering work requires checking the relevant laws for each plot of land in the construction section and submitting consultation documents to many agencies. There are about 150 related laws and over 900 land-use regulations to consult on. Preparing these documents by hand for months cost a lot of time and money, and accuracy was low.',
                'The client had completed a program that generates these documents automatically and asked us to patent it.'
            ] },
            { h: 'Finding the core algorithms in a mass of code', p: [
                'What we first received was very long source code and an enormous Excel database. Code itself is protected by copyright, not patents, so what we needed to protect with a patent was how the program works: its algorithms.',
                'Meeting the CEO several times, we drew the program’s working sequence as flowcharts and wrote the patents around that core flow.'
            ], cards: [
                ['Automatic consultation documents', 'The program extracts the administrative districts and lot numbers in the construction section, collects external real estate information to build base data, and automatically generates the forms and attachments for each consulting agency.', 'Patent'],
                ['Automatic land maps by land characteristics', 'From a land map, the program extracts the lot numbers and districts included in the work, gathers land characteristic information and automatically creates layers by land characteristics on the map.', 'Patent']
            ] },
            { h: 'Past the office action to registration', p: [
                'The examiner issued an office action citing 3 prior patents. Our analysis showed that they were in a similar technical field but had little to do with construction permits, and did not include creating base data files, extracting administrative codes or collecting external data.',
                'We explained these differences in our arguments and amendments, and the patents were registered. The client was delighted, saying it was the first patent in the construction permit field, and used it to expand partnerships with public agencies, local governments and design offices.'
            ] },
            { h: 'Result', p: [
                'Two patents, one on automatically generating consultation documents and one on automatically generating land maps by land characteristics, were registered in June 2018 and remain in force.'
            ] }
        ],
        lessons: [
            'What you protect with a patent is not the code itself but the order in which the program works: its algorithm.',
            'A large amount of material is fine. We start by drawing the core flow as a flowchart together with you.',
            'Comparing the prior patents in an office action carefully lets you get registered on processing steps found only in your invention.'
        ],
        services: [['/patent', 'Patent and utility model filing']]
    },

    'baebang-cucumber-trademark': {
        title: 'How a farm brand with a place name got registered',
        description: 'An agricultural cooperative’s cucumber brand, containing both a place name and a product name, was registered as a trademark covering the goods and their sale.',
        lead: 'An agricultural cooperative wanted to protect a brand for cucumbers grown in its area. A place name plus “cucumber” alone is hard to register, so we added a phrase picturing the growing area to make one name, and registered it for both the cucumbers and the services of selling them.',
        facts: [
            ['Rights', 'Trademark (still in force)'],
            ['Field', 'Agricultural products · Fresh cucumbers'],
            ['Filed', 'November 2013'],
            ['Registered', 'July 2014 (about 8 months)']
        ],
        timeline: [
            ['2013.11', 'Trademark filed, meaning “dew-kissed open-field Baebang cucumbers” (goods + sales services)'],
            ['2014.04', 'Published for opposition'],
            ['2014.06', 'Decision to register'],
            ['2014.07', 'Trademark registered and kept in force ever since']
        ],
        blocks: [
            { h: 'Background', p: [
                'A local agricultural cooperative decided to sell the cucumbers grown by its members under one brand. To stand out from cucumbers from other regions it needed a name, and the task was to keep anyone else from taking that name first.'
            ] },
            { h: 'Why are place names hard to register?', p: [
                'Marks that simply add a product name to a place name, like “○○ cucumbers” or “○○ rice”, are hard to register, because everyone farming in that area must be free to use those words. Words describing a growing method, such as “open-field”, likewise cannot be monopolized.'
            ], cards: [
                ['Names that are hard to register', 'Place name + product name (e.g. ○○ cucumbers)\nWords that plainly describe growing methods or quality', 'Risk of rejection'],
                ['Names that can be registered', 'A name that adds a distinctive expression to the place name so the whole reads as one brand', 'Registrable']
            ] },
            { h: 'What we did', steps: [
                ['Make it one name', 'Rather than leaving just the place name and “open-field cucumbers”, we put “dew-kissed”, which evokes the freshness of the growing area, in front so the whole reads as one brand phrase.'],
                ['Cover the goods and their sale', 'Besides the goods “fresh cucumbers”, we designated services for each way of selling them: wholesale and retail of cucumbers, online sales and direct sales at the farm. Whatever channel the cooperative uses, the same name is protected.'],
                ['Fit the scope to the actual product', 'By specifying the designated goods as “fresh cucumbers”, the cooperative received a right that fits exactly what it sells.']
            ] },
            { h: 'Result', p: [
                'Filed in November 2013, it was registered in July 2014, about 8 months later, and remains in force more than 10 years on. With a well-built name and well-chosen goods, even local farm produce can become a long-lasting brand asset.'
            ] }
        ],
        lessons: [
            'A place name plus a product name alone is hard to register. Add a distinctive expression to make one brand.',
            'Designating services such as wholesale, retail and online sales, not just the goods, protects every sales channel.',
            'A trademark right can be kept indefinitely by renewing it every 10 years. The longer you will use a name, the earlier you should register it.'
        ],
        services: [['/trademark', 'Trademark filing and registration']]
    },

    'baeung-pet-funeral-trademark': {
        title: 'A last goodbye to a pet: “Baeung” registered as a service mark',
        description: 'The pet funeral service brand “Baeung” was registered for services including pet funerals, cremation and urn care.',
        lead: 'A company providing pet funerals chose “Baeung”, a Korean word for seeing someone off with care, as the name of its service. We designated every service it actually provides, from funerals and cremation to urn care, and the mark was registered.',
        facts: [
            ['Rights', '1 trademark (services, still in force)'],
            ['Field', 'Pet funeral services (Class 45)'],
            ['Filed', 'November 2024'],
            ['Registered', 'December 2025']
        ],
        timeline: [
            ['2024.11', '“Baeung” trademark filed (services related to pet funerals)'],
            ['2025.11', 'Published for opposition'],
            ['2025.12', 'Decision to register and registration']
        ],
        blocks: [
            { h: 'Background', p: [
                'As more households treat pets as family, pet funeral services are growing. The client was preparing a service covering funerals, cremation and urn care, and chose “Baeung”, a heartfelt name that owners can easily remember, as its brand.'
            ] },
            { h: 'Services can have trademarks too', p: [
                'Trademarks are not only for goods. Businesses that sell services, such as funerals, grooming or education, can register trademarks by designating services (Classes 35–45). Pet funerals fall under Class 45.',
                'When choosing a name, what matters is whether it simply describes the service. A name that describes the service itself, like “pet funeral”, is hard to register, but “Baeung” only evokes the mood and meaning of the service without describing it directly, making it well suited as a brand.'
            ] },
            { h: 'What we did', steps: [
                ['List every service actually provided', 'We designated pet funeral services, pet cremation, pet urn care, pet funeral assistance and animal burial services, leaving nothing out.'],
                ['Include services for future growth', 'We also designated services the business may expand into, such as funeral halls, burial services and funeral information services, so it can grow without changing its name.'],
                ['Registered after publication', 'After publication in November 2025, the mark received a decision to register and was registered in December the same year.']
            ] },
            { h: 'Result', p: [
                '“Baeung” is now a trademark right covering pet funeral services as a whole. If another business offers pet funeral services under the same or a similar name, this right can be used against it.'
            ] }
        ],
        lessons: [
            'Services can be registered as trademarks too. If you sell services like funerals, grooming or education, designate services.',
            'A name that evokes meaning and mood is easier to register than one that directly describes the service.',
            'Designating not only your current services but also those you will soon expand into means fewer name changes later.'
        ],
        services: [['/trademark', 'Trademark filing and registration']]
    },

    'pet-toothbrush-design': {
        title: 'Bristles shaped for a pet’s mouth, protected by their shape',
        description: 'A pet toothbrush with narrow, long bristles at the front and wide, short bristles at the back was registered as a design.',
        lead: 'This toothbrush has bristles of different widths and lengths front and back, making it easy to clean a pet’s small mouth and the gaps between its teeth. We filed this distinctive bristle shape as a design, and it was registered.',
        facts: [
            ['Rights', '1 design (still in force)'],
            ['Field', 'Pet supplies · Toothbrushes'],
            ['Filed', 'January 2024'],
            ['Registered', 'December 2024']
        ],
        timeline: [
            ['2024.01', 'Design filed for a pet toothbrush (7 drawings + enlarged drawing of the bristles)'],
            ['2024.12', 'Decision to register and registration']
        ],
        blocks: [
            { h: 'What is the product?', p: [
                'A toothbrush for brushing a pet’s teeth. Many fine bristles are densely set at the front of the body, and the front bristles are narrower but longer than those at the back. The shape lets the narrow, long front bristles reach deep inside a small mouth. The body and bristles are made of synthetic resin.'
            ] },
            { h: 'All toothbrushes look alike. Can it be a design?', p: [
                'Toothbrushes are common, so it is easy to think “they are all alike anyway”. But a design can be registered even if the article as a whole is not new, as long as its shape and pattern feel different from existing products.',
                'This toothbrush’s distinctive feature was its bristle shape, changing in width and length from front to back. So we made the combination of the toothbrush’s shape and pattern the point of the creation and filed it.'
            ] },
            { h: 'What we did', steps: [
                ['Name the article precisely', 'A design right is effective only for the article filed and similar articles. So we defined the article clearly as a “pet toothbrush”, not just a “toothbrush”.'],
                ['Seven views', 'We drew the whole product plus front, rear, left, right, top and bottom views.'],
                ['Show the feature in an enlarged drawing', 'We added a separate enlarged drawing of the bristles, the core of this design, so the changing bristle shape can be seen at a glance.']
            ] },
            { h: 'Result', p: [
                'Filed in January 2024, it was registered as a design in December. If someone else makes and sells a pet toothbrush with the same or a similar shape, the design right can stop them.'
            ] }
        ],
        lessons: [
            'Even a common article can be registered as a design if its shape has features of its own.',
            'Show distinctive parts in separate enlarged drawings. It makes the core clear to the examiner and in any later dispute.',
            'If a specific part, like the bristles, is the core, it is worth also considering a partial design that protects just that part.'
        ],
        services: [['/design', 'Design filing and registration']]
    },

    'hand-warmer-powerbank-design': {
        title: 'A hand warmer that splits in two and becomes a heart, registered in 3 months',
        description: 'A portable hand warmer that doubles as a power bank, splits in two and turns into a heart shape when rotated, was filed as a design and registered in about 3 months.',
        lead: 'This product warms your hands and also works as a power bank for charging a phone. It splits into two pieces that attach with magnets, and turns into a heart shape when rotated. We filed this shape as a design, and it was registered in about 3 months.',
        facts: [
            ['Rights', '1 design (still in force)'],
            ['Field', 'Small appliances · Portable hand warmers'],
            ['Filed', 'September 2025'],
            ['Registered', 'December 2025 (about 3 months)']
        ],
        timeline: [
            ['2025.09', 'Design filed for a portable hand warmer with a power bank function'],
            ['2025.12', 'Decision to register and registration (about 3 months after filing)']
        ],
        blocks: [
            { h: 'What is the product?', p: [
                'It uses its built-in battery to produce heat and warm your hands, and when needed it also works as a power bank to charge devices such as phones.',
                'What stands out is its shape. The product splits into two pieces with magnets inside the split faces, so they can be attached and detached, and while attached they can be rotated along the split face. Rotated, the two pieces form a heart.'
            ] },
            { h: 'How do you show the design of a moving product?', p: [
                'For a design, the drawings are the scope of the right. But this product changes shape as it splits and rotates. Drawing only its basic form would miss the heart, and drawing only the changed forms would miss its everyday look.'
            ], steps: [
                ['The basic form in seven views', 'A perspective view plus front, rear, left, right, top and bottom views showed its everyday form completely.'],
                ['The changing forms in reference drawings', 'The heart shape after rotating and the two separated pieces were attached as reference drawings, bringing out what makes this product unique.'],
                ['A short, accurate description', 'The design description clearly stated its dual use as a hand warmer and power bank, the magnetic attach-detach and rotating structure, and its synthetic resin and metal materials.']
            ] },
            { h: 'Result', p: [
                'Filed in September 2025, it received a decision to register in December and was registered right away: about 3 months from filing to registration. Even for products where launch timing matters, like winter seasonal goods, a design can secure a right relatively quickly.'
            ] }
        ],
        lessons: [
            'For a product that changes shape, always include the changed forms as reference drawings along with the basic drawings.',
            'Designs tend to be registered faster than patents, which suits seasonal or trend-driven products.',
            'If structures like splitting or rotating have technical features, consider a utility model or patent as well.'
        ],
        services: [['/design', 'Design filing and registration']]
    },

    'fire-door-hook-patent': {
        title: 'A fire door that bends the flames three times, patented in 9 months',
        description: 'A recessed double-swing fire door in which the frame and door leaf hook into each other, forcing flames through a gap that bends three times, was registered as a patent 9 months after filing.',
        lead: 'In a fire, hot air pushes the door so that the frame and door leaf separate, and flames spread through the gap. A fire door in which the frame and leaf hook into each other to block this gap was filed as a patent and registered in 9 months.',
        facts: [
            ['Rights', '1 patent (still in force)'],
            ['Field', 'Construction · Fire doors'],
            ['Filed', 'March 2020'],
            ['Registered', 'December 2020 (about 9 months)']
        ],
        timeline: [
            ['2020.03', 'Patent filed for a recessed fire door opening to 90° and 180°'],
            ['2020.12', 'Patent registered (about 9 months after filing)'],
            ['After registration', 'The right was transferred to a company and used in its business; later fire door applications have cited this patent as prior art']
        ],
        blocks: [
            { h: 'What problem did it solve?', p: [
                'A fire door must block flames and smoke when closed. But in a fire, hot air pushes on the door so that the frame and door leaf gradually separate, and that gap becomes a path for the flames.',
                'The client developed a recessed double-swing fire door that reduces this gap while still opening fully to 90° and even 180°.'
            ] },
            { h: 'The core idea: a door that hooks together', p: [
                'A catch runs the full height of the frame, and a fastening part runs along the door leaf. When the door closes, the two hook into each other.'
            ], cards: [
                ['The flames bend three times', 'Three narrow passages are formed in a row where the parts meet, so flames passing through them one after another lose strength and die down.', 'Flame blocking'],
                ['The harder it is pushed, the tighter it seals', 'Even if hot air pushes the door open on one side, thanks to the hook structure the remaining parts press together more tightly and support each other.', 'Durability']
            ] },
            { h: 'What we did', steps: [
                ['Put the structure in one sentence', 'The claim captured the core structure: the frame’s catch and the leaf’s fastening part hook together to form three flame passages.'],
                ['Tie the effects to the structure', 'The specification explained that the effects, “flames die out as they pass through the passages” and “even if it opens, the rest seals more tightly”, follow directly from the structure. When structure and effect are clearly linked, the examiner is easier to persuade.'],
                ['Fast registration', 'The patent was registered 9 months after filing, so the client had its right early.']
            ] },
            { h: 'Result', p: [
                'Filed in March 2020, it was registered as a patent that December and remains in force. After registration the right was transferred to a company and is used as a business asset, and many later fire door applications cite this patent as prior art. It has become a reference technology in the industry.'
            ] }
        ],
        lessons: [
            'Stating clearly the problem met in the field (a gap opened by hot air) makes the value of the solution clear too.',
            'Explaining effects as following directly from the structure helps you get through examination quickly.',
            'A patent obtained in an individual’s name can be transferred to a company and used as a business asset.'
        ],
        services: [['/patent', 'Patent filing and registration']]
    },

    'rice-teabag-composition-patent': {
        title: 'A tea bag you add when cooking rice: university research turned into a patent',
        description: 'A tea bag of Phellinus mushroom, lizard’s tail, gardenia and jujube powders added when cooking rice, and the functional composition itself, were patented based on a university research team’s test results.',
        lead: 'A university research team mixed powders of four ingredients, including Phellinus mushroom, into a tea bag you simply put in when cooking rice. Based on antioxidant and anti-aging effects confirmed by experiments, both the composition and the tea bag were patented.',
        facts: [
            ['Rights', '1 patent (still in force)'],
            ['Field', 'Functional food · University research'],
            ['Filed', 'April 2020'],
            ['Registered', 'July 2022']
        ],
        timeline: [
            ['2020.04', 'Patent filed for a functional food composition and a rice-cooking tea bag'],
            ['2020–2022', 'Examination'],
            ['2022.07', 'Patent registered and kept in force since']
        ],
        blocks: [
            { h: 'What is the invention?', p: [
                'A functional food composition of finely ground Phellinus mushroom, lizard’s tail (Saururus chinensis), gardenia and jujube, and a tea bag holding this powder that is added when cooking rice. The particle size was set at 250–600㎛. The idea is to add functional ingredients naturally to the rice you eat every day.'
            ] },
            { h: 'How is a food composition patent different?', p: [
                'For mechanical or IT inventions, you can often infer the effect just from the structure. For food and pharmaceutical compositions, it is hard to know in advance what effect a mixture will have. So “these ingredients are known to be good for you” is not enough; it matters to show by experiment the effect that actually appears when they are combined.'
            ], cards: [
                ['Mechanical and IT inventions', 'The effect can be predicted from the structure\nThe key is explaining the structural difference', 'Structure-driven'],
                ['Food and pharmaceutical compositions', 'The effect of a mixture is hard to predict\nThe key is showing the effect with experimental data', 'Data-driven']
            ] },
            { h: 'What we did', steps: [
                ['Put the test results at the center of the specification', 'We fully described what the research team confirmed: increased resistance to drying, heat and oxidative stress, increased antioxidant enzyme activity, and reduced accumulation of reactive oxygen and an aging substance (lipofuscin).'],
                ['Show there were no side effects', 'We also included results showing no effect on other physiological functions such as growth, reproduction, food intake and movement, showing both effect and safety.'],
                ['Claim the composition and the product together', 'Claiming both the functional food composition itself and the rice-cooking tea bag that contains it brought both the ingredient mix and the real product form under the right.']
            ] },
            { h: 'Result', p: [
                'Filed in April 2020, it was registered as a patent in July 2022 and remains in force. The university’s research did not stop at a paper; it became a patent asset that can be licensed to companies or made into products.'
            ] }
        ],
        lessons: [
            'For food and pharmaceutical compositions, experimental data is the key to registration. Show the effect in numbers and results.',
            'Claiming not only the composition but also a real product form like a tea bag gives you a more useful right for commercialization.',
            'Research results from universities and institutes, once patented, become the basis for technology transfer.'
        ],
        services: [['/patent', 'Patent filing and registration']]
    }
};
