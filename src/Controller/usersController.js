
const db = require('../config/db');
const bcrypt = require('bcrypt');
const tampilUsers = async (req, res) => {
    try {
        const query = 'SELECT * FROM users';
        const [rows] = await db.query(query);
        return res.status(200).json({
            message: 'berhasil get data users',
            data: rows
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

const getById = async (req, res) => {
    try {
        const { id } = req.params;
        const query = 'SELECT * FROM users WHERE id = ?';
        const [rows] = await db.query(query, [id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'User tidak ditemukan' });
        }
        return res.status(200).json({
            message: 'berhasil get user by id',
            data: rows[0]
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

const createUsers = async (req, res) => {
  try {
    const { nama, email, password, role } = req.body;

   
    if (!nama || !email || !password || !role) {
      return res.status(400).json({
        status: "error",
        message: "nama, email, password, dan role wajib diisi",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const query = "INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)";
    
    await db.execute(query, [nama, email, hashedPassword, role]);

    return res.status(201).json({
      status: "success",
      message: "sukses menambahkan user baru",
    });

  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};


const updateUsers = async (req, res) => {
    try {
        const { id } = req.params;
        const { nama, email, password, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const query = 'UPDATE users SET nama = ?, email = ?, password = ?, role = ? WHERE id = ?';
        const [result] = await db.execute(query, [nama, email, hashedPassword, role, id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'User tidak ditemukan atau tidak ada perubahan' });
        }
        return res.status(200).json({
            message: 'berhasil update data user'
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

const deleteUsers = async (req, res) => {
    try {
        const { id } = req.params;
        const query = 'DELETE FROM users WHERE id = ?';
        const [result] = await db.query(query, [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'User tidak ditemukan' });
        }
        return res.status(200).json({
            message: 'berhasil delete data user'
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

module.exports = {
    tampilUsers,
    createUsers,
    updateUsers,
    deleteUsers,
    getById
};