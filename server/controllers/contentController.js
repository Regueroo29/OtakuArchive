const pool = require('../config/db');

exports.getAllContent = async (req, res) => {
    try {
        const { type, status, genre, search, sort } = req.query;
        
        let sql = `
            SELECT c.*, ct.name as type_name, s.name as status_name,
                   GROUP_CONCAT(g.name) as genres
            FROM content c
            LEFT JOIN content_types ct ON c.type_id = ct.id
            LEFT JOIN statuses s ON c.status_id = s.id
            LEFT JOIN content_genres cg ON c.id = cg.content_id
            LEFT JOIN genres g ON cg.genre_id = g.id
            WHERE 1=1
        `;
        
        const params = [];
        
        if (type) {
            sql += ' AND ct.name = ?';
            params.push(type);
        }
        
        if (status) {
            sql += ' AND s.name = ?';
            params.push(status);
        }
        
        if (genre) {
            sql += ' AND g.slug = ?';
            params.push(genre);
        }
        
        if (search) {
            sql += ' AND (c.title LIKE ? OR c.native_title LIKE ? OR c.romaji_title LIKE ?)';
            const searchTerm = `%${search}%`;
            params.push(searchTerm, searchTerm, searchTerm);
        }
        
        sql += ' GROUP BY c.id';
        
        // Sorting
        switch(sort) {
            case 'newest': sql += ' ORDER BY c.created_at DESC'; break;
            case 'popular': sql += ' ORDER BY c.views DESC'; break;
            case 'rating': sql += ' ORDER BY c.rating DESC'; break;
            default: sql += ' ORDER BY c.id DESC';
        }
        
        const [rows] = await pool.execute(sql, params);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getContentById = async (req, res) => {
    try {
        const { id } = req.params;
        
        const [content] = await pool.execute(`
            SELECT c.*, ct.name as type_name, s.name as status_name
            FROM content c
            LEFT JOIN content_types ct ON c.type_id = ct.id
            LEFT JOIN statuses s ON c.status_id = s.id
            WHERE c.id = ?
        `, [id]);
        
        if (content.length === 0) {
            return res.status(404).json({ message: 'Content not found' });
        }
        
        const [genres] = await pool.execute(`
            SELECT g.name, g.slug 
            FROM content_genres cg
            JOIN genres g ON cg.genre_id = g.id
            WHERE cg.content_id = ?
        `, [id]);
        
        res.json({ ...content[0], genres });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getFilters = async (req, res) => {
    try {
        const [types] = await pool.execute('SELECT name FROM content_types');
        const [statuses] = await pool.execute('SELECT name FROM statuses');
        const [genres] = await pool.execute('SELECT name, slug FROM genres ORDER BY name');
        
        res.json({
            types: types.map(t => t.name),
            statuses: statuses.map(s => s.name),
            genres: genres
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};