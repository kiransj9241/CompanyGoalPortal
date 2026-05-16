exports.suggestGoals = async (req, res) => {
    try {
        const thrustAreas = ['Operational Excellence', 'Customer Satisfaction', 'Innovation', 'Financial Growth', 'People & Culture'];
        const suggestions = [
            {
                title: 'Optimize Delivery Latency',
                description: 'Reduce the average processing time for regional logistics by 10% through route optimization.',
                thrustArea: 'Operational Excellence',
                uomType: 'Percentage',
                target: 10,
                weightage: 20,
                kpiCategory: 'Productivity'
            },
            {
                title: 'Customer NPS Improvement',
                description: 'Achieve a Net Promoter Score of 45+ through enhanced post-delivery support.',
                thrustArea: 'Customer Satisfaction',
                uomType: 'Numeric Min',
                target: 45,
                weightage: 25,
                kpiCategory: 'Service'
            },
            {
                title: 'R&D Innovation Pipeline',
                description: 'Launch 2 new feature prototypes for the next-gen tracking module.',
                thrustArea: 'Innovation',
                uomType: 'Numeric Min',
                target: 2,
                weightage: 15,
                kpiCategory: 'Development'
            }
        ];

        // Randomly pick 2 suggestions for the demo
        const randomSuggestions = suggestions.sort(() => 0.5 - Math.random()).slice(0, 2);
        res.json(randomSuggestions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getPerformanceInsights = async (req, res) => {
    try {
        // Mock AI logic: Find goals with low progress
        const goals = await Goal.find({ owner: req.user._id, status: 'Approved' });
        const insights = goals.map(g => ({
            goal: g.title,
            insight: g.locked ? 'This goal is on track but requires 15% more effort to hit Q3 milestones.' : 'Recommendation: Break this goal into smaller sub-tasks to improve tracking.',
            priority: 'Medium'
        }));
        res.json(insights);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
