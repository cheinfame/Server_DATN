const { getDirections } = require('../services/mapbox');

const calculateNavigatingRoute = async (req, res) => {
    try {
        const { origin, destination, waypoints } = req.body;

        // Validate input
        if (!origin || !destination) {
            return res.status(400).json({ 
                message: 'Origin and destination are required' 
            });
        }

        // Get route directions
        const routeData = await getDirections(origin, destination, waypoints);

        if (!routeData) {
            return res.status(404).json({ 
                message: 'Unable to calculate route' 
            });
        }

        res.status(200).json({
            message: 'Route calculated successfully',
            data: {
                distance: routeData.distance,
                duration: routeData.duration,
                geometry: routeData.geometry
            }
        });

    } catch (error) {
        res.status(500).json({ 
            message: 'Failed to get route', 
            error: error.message 
        });
    }
};

module.exports = {
    calculateNavigatingRoute
};