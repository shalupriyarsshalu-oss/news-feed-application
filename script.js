// Sample news data for different categories
        const newsData = {
            technology: [
                {
                    id: 1,
                    title: "AI Revolution: New ChatGPT Model Breaks Performance Records",
                    excerpt: "The latest AI model shows unprecedented capabilities in reasoning and problem-solving.",
                    content: "Artificial Intelligence has reached a new milestone with the release of the latest language model that demonstrates remarkable improvements in logical reasoning, mathematical problem-solving, and creative writing. The model shows a 40% improvement over previous versions and can handle complex multi-step problems with greater accuracy. Researchers believe this breakthrough will revolutionize how we interact with AI systems in education, healthcare, and business applications.",
                    time: "2 hours ago",
                    icon: "🤖"
                },
                {
                    id: 2,
                    title: "Apple Unveils Revolutionary Foldable iPhone Prototype",
                    excerpt: "Tech giant Apple showcases its first foldable smartphone with innovative design features.",
                    content: "Apple has finally entered the foldable smartphone market with a revolutionary design that addresses previous durability concerns. The new prototype features a unique hinge mechanism and ultra-thin glass display that can fold over 200,000 times without degradation. The device runs on Apple's new A18 chip and includes advanced camera systems optimized for the foldable form factor.",
                    time: "4 hours ago",
                    icon: "📱"
                },
                {
                    id: 3,
                    title: "Quantum Computing Breakthrough Solves Complex Problems",
                    excerpt: "Scientists achieve quantum supremacy in solving real-world optimization problems.",
                    content: "A team of quantum computing researchers has successfully demonstrated quantum supremacy in solving complex optimization problems that would take classical computers thousands of years. The breakthrough involves a new quantum algorithm that can optimize supply chain logistics, financial portfolios, and drug discovery processes with unprecedented speed and accuracy.",
                    time: "6 hours ago",
                    icon: "⚛️"
                }
            ],
            business: [
                {
                    id: 4,
                    title: "Global Stock Markets Reach All-Time Highs",
                    excerpt: "Major indices worldwide surge following positive economic indicators and corporate earnings.",
                    content: "Stock markets around the world have reached record highs as investors respond positively to strong corporate earnings reports and encouraging economic data. The S&P 500, NASDAQ, and international markets have all posted significant gains, with technology and healthcare sectors leading the rally. Analysts attribute the surge to improved consumer confidence and robust job market data.",
                    time: "1 hour ago",
                    icon: "📈"
                },
                {
                    id: 5,
                    title: "Major Tech Merger Creates Industry Giant",
                    excerpt: "Two leading technology companies announce merger worth $150 billion.",
                    content: "In a landmark deal that will reshape the technology landscape, two major tech companies have announced a merger valued at $150 billion. The combined entity will create synergies in cloud computing, artificial intelligence, and enterprise software solutions. Regulatory approval is expected within 12-18 months, pending antitrust reviews in multiple jurisdictions.",
                    time: "3 hours ago",
                    icon: "🤝"
                }
            ],
            sports: [
                {
                    id: 6,
                    title: "World Cup Final Breaks Viewership Records",
                    excerpt: "Historic football match watched by over 2 billion people worldwide.",
                    content: "The World Cup final has shattered all previous viewership records, with an estimated 2.2 billion people tuning in to watch the thrilling match. The game, which went to penalty kicks after a 2-2 draw, featured spectacular goals and dramatic moments that kept viewers on the edge of their seats. Social media engagement also reached unprecedented levels with over 500 million posts during the match.",
                    time: "5 hours ago",
                    icon: "⚽"
                },
                {
                    id: 7,
                    title: "Tennis Championship Produces Stunning Upset Victory",
                    excerpt: "Unseeded player defeats world number one in straight sets.",
                    content: "In one of the biggest upsets in tennis history, an unseeded player has defeated the world number one in straight sets to claim their first Grand Slam title. The victory came after a dominant performance that showcased exceptional skill and mental fortitude. The win marks a changing of the guard in professional tennis and has inspired a new generation of players.",
                    time: "8 hours ago",
                    icon: "🎾"
                }
            ],
            entertainment: [
                {
                    id: 8,
                    title: "Blockbuster Movie Breaks Opening Weekend Records",
                    excerpt: "Superhero film earns $300 million globally in its first three days.",
                    content: "The latest superhero blockbuster has smashed box office records, earning over $300 million worldwide during its opening weekend. The film, which features cutting-edge visual effects and an ensemble cast, has received critical acclaim for its storytelling and character development. Industry experts predict it will become one of the highest-grossing films of all time.",
                    time: "1 day ago",
                    icon: "🎬"
                },
                {
                    id: 9,
                    title: "Music Festival Announces Star-Studded Lineup",
                    excerpt: "Annual festival reveals biggest lineup in its 20-year history.",
                    content: "The world's largest music festival has announced its most impressive lineup ever, featuring over 200 artists across multiple genres. Headliners include Grammy-winning artists, emerging talents, and legendary performers reuniting for special performances. The three-day event is expected to attract over 500,000 attendees from around the globe.",
                    time: "2 days ago",
                    icon: "🎵"
                }
            ],
            health: [
                {
                    id: 10,
                    title: "Revolutionary Cancer Treatment Shows 95% Success Rate",
                    excerpt: "New immunotherapy treatment offers hope for previously untreatable cancers.",
                    content: "Medical researchers have announced breakthrough results from clinical trials of a new cancer immunotherapy treatment that shows a 95% success rate in treating previously incurable forms of the disease. The treatment works by training the patient's immune system to recognize and attack cancer cells more effectively. The therapy is expected to receive fast-track approval from regulatory agencies.",
                    time: "3 hours ago",
                    icon: "🏥"
                },
                {
                    id: 11,
                    title: "Mental Health App Reduces Anxiety by 60% in Studies",
                    excerpt: "Digital therapy platform shows significant improvements in patient outcomes.",
                    content: "A comprehensive study involving 10,000 participants has shown that a new mental health app can reduce anxiety symptoms by an average of 60% within eight weeks. The app uses evidence-based cognitive behavioral therapy techniques combined with AI-powered personalization to deliver targeted interventions. Mental health professionals are calling it a game-changer for accessible mental healthcare.",
                    time: "6 hours ago",
                    icon: "🧠"
                }
            ],
            science: [
                {
                    id: 12,
                    title: "Mars Mission Discovers Evidence of Ancient Water",
                    excerpt: "NASA rover finds mineral deposits indicating past presence of liquid water.",
                    content: "NASA's latest Mars rover has made a groundbreaking discovery, finding mineral deposits that provide strong evidence of ancient water activity on the Red Planet. The discovery includes sedimentary rock formations and mineral compositions that could only have formed in the presence of liquid water over extended periods. This finding significantly increases the possibility that Mars once harbored microbial life.",
                    time: "4 hours ago",
                    icon: "🚀"
                },
                {
                    id: 13,
                    title: "Scientists Create Artificial Photosynthesis System",
                    excerpt: "Breakthrough technology could revolutionize clean energy production.",
                    content: "Researchers have successfully created an artificial photosynthesis system that converts carbon dioxide and water into clean fuel using only sunlight. The system mimics natural photosynthesis but is 10 times more efficient than plants. This breakthrough could provide a sustainable solution for both carbon capture and renewable energy production, potentially transforming how we address climate change.",
                    time: "7 hours ago",
                    icon: "🔬"
                }
            ],
            politics: [
                {
                    id: 14,
                    title: "International Climate Agreement Reaches Historic Milestone",
                    excerpt: "195 countries commit to ambitious carbon reduction targets.",
                    content: "World leaders have reached a historic climate agreement with 195 countries committing to reduce carbon emissions by 50% within the next decade. The agreement includes unprecedented funding for renewable energy infrastructure and support for developing nations to transition to clean energy. Environmental groups are calling it the most significant climate action in history.",
                    time: "2 hours ago",
                    icon: "🏛️"
                },
                {
                    id: 15,
                    title: "Electoral Reform Bill Passes with Bipartisan Support",
                    excerpt: "Landmark legislation aims to modernize voting systems nationwide.",
                    content: "Congress has passed comprehensive electoral reform legislation with rare bipartisan support, introducing measures to modernize voting systems, enhance election security, and improve voter access. The bill includes provisions for paper ballot backups, cybersecurity standards, and expanded early voting options. Supporters say it will strengthen democracy and restore public confidence in elections.",
                    time: "5 hours ago",
                    icon: "🗳️"
                }
            ],
            weather: [
                {
                    id: 16,
                    title: "Unprecedented Heat Wave Breaks Temperature Records",
                    excerpt: "Multiple cities record highest temperatures in over 100 years.",
                    content: "A massive heat wave has shattered temperature records across multiple regions, with some cities recording their highest temperatures in over a century. Meteorologists attribute the extreme weather to a combination of climate patterns and global warming effects. Authorities have issued health warnings and opened cooling centers to protect vulnerable populations from the dangerous heat.",
                    time: "1 hour ago",
                    icon: "🌡️"
                },
                {
                    id: 17,
                    title: "Advanced Weather Prediction System Launches",
                    excerpt: "New AI-powered system provides 14-day accurate forecasts.",
                    content: "Meteorologists have launched an revolutionary weather prediction system powered by artificial intelligence that can provide accurate forecasts up to 14 days in advance. The system processes vast amounts of atmospheric data and uses machine learning to identify weather patterns with unprecedented precision. This breakthrough will significantly improve disaster preparedness and agricultural planning.",
                    time: "9 hours ago",
                    icon: "🌤️"
                }
            ],
            comedy: [
                {
                    id: 18,
                    title: "Viral Comedy Video Reaches 100 Million Views",
                    excerpt: "Internet comedian's latest sketch becomes global phenomenon.",
                    content: "A comedy sketch about everyday life has gone viral, reaching 100 million views in just one week. The video, which humorously depicts common workplace situations, has resonated with audiences worldwide and spawned countless memes and reaction videos. The comedian has announced plans for a full-length comedy special based on the viral success.",
                    time: "3 hours ago",
                    icon: "😂"
                },
                {
                    id: 19,
                    title: "Comedy Festival Announces Surprise Headliner",
                    excerpt: "Legendary comedian makes rare public appearance at annual festival.",
                    content: "The annual International Comedy Festival has announced a surprise headliner - a legendary comedian who rarely makes public appearances. The announcement has sent ticket sales soaring and comedy fans scrambling to attend what promises to be a historic performance. The festival organizers are calling it the comedy event of the decade.",
                    time: "1 day ago",
                    icon: "🎭"
                }
            ],
            travel: [
                {
                    id: 20,
                    title: "New Hyperloop Route Connects Major Cities in 30 Minutes",
                    excerpt: "Revolutionary transportation system begins commercial operations.",
                    content: "The world's first commercial hyperloop system has begun operations, connecting two major cities in just 30 minutes - a journey that previously took 3 hours by car. The high-speed transportation system uses magnetic levitation and low-pressure tubes to achieve speeds of up to 600 mph. Travel industry experts predict this technology will revolutionize intercity transportation.",
                    time: "2 hours ago",
                    icon: "🚄"
                },
                {
                    id: 21,
                    title: "Space Tourism Becomes Accessible to Middle Class",
                    excerpt: "New company offers orbital flights at fraction of previous cost.",
                    content: "A breakthrough in space tourism has made orbital flights accessible to middle-class travelers, with prices dropping to $50,000 per person. The company's reusable spacecraft technology has dramatically reduced costs while maintaining safety standards. The first commercial flights are scheduled to begin next year, with thousands already on the waiting list for this once-in-a-lifetime experience.",
                    time: "6 hours ago",
                    icon: "✈️"
                }
            ]
        };

        // Authentication functions
        function showLogin() {
            document.getElementById('loginPage').classList.remove('hidden');
            document.getElementById('signupPage').classList.add('hidden');
        }

        function showSignup() {
            document.getElementById('signupPage').classList.remove('hidden');
            document.getElementById('loginPage').classList.add('hidden');
        }

        function showMainApp() {
            document.getElementById('loginPage').classList.add('hidden');
            document.getElementById('signupPage').classList.add('hidden');
            document.getElementById('mainApp').style.display = 'block';
        }

        function logout() {
            document.getElementById('mainApp').style.display = 'none';
            document.getElementById('loginPage').classList.remove('hidden');
            showCategories();
        }

        // Navigation functions
        function showCategories() {
            document.getElementById('categoriesSection').classList.remove('hidden');
            document.getElementById('newsSection').classList.add('hidden');
        }

        function showNews(category) {
            document.getElementById('categoriesSection').classList.add('hidden');
            document.getElementById('newsSection').classList.remove('hidden');
            
            const categoryTitle = document.getElementById('categoryTitle');
            categoryTitle.textContent = category.charAt(0).toUpperCase() + category.slice(1) + ' News';
            
            const newsGrid = document.getElementById('newsGrid');
            const categoryNews = newsData[category] || [];
            
            newsGrid.innerHTML = categoryNews.map(news => `
                <div class="news-card" onclick="showNewsDetail(${news.id}, '${category}')">
                    <div class="news-image">${news.icon}</div>
                    <div class="news-content">
                        <h3 class="news-title">${news.title}</h3>
                        <p class="news-excerpt">${news.excerpt}</p>
                        <div class="news-meta">
                            <span>${news.time}</span>
                            <span>Read more →</span>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function showNewsDetail(newsId, category) {
            const news = newsData[category].find(item => item.id === newsId);
            if (!news) return;
            
            document.getElementById('modalImage').textContent = news.icon;
            document.getElementById('modalTitle').textContent = news.title;
            document.getElementById('modalText').textContent = news.content;
            document.getElementById('newsModal').style.display = 'block';
        }

        function closeModal() {
            document.getElementById('newsModal').style.display = 'none';
        }

        // Event listeners
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            showMainApp();
        });

        document.getElementById('signupForm').addEventListener('submit', function(e) {
            e.preventDefault();
            showMainApp();
        });

        // Close modal when clicking outside
        document.getElementById('newsModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });

        // Initialize app
        document.addEventListener('DOMContentLoaded', function() {
            showLogin();
        });