const ItemGroup = require('../Models/ItemGroup');



const addItemGroup = async (req,res) => { 
    const itemgroup = new ItemGroup(req.body);
    try {
        await itemgroup.save();
        res.status(201).send(itemgroup);
    } catch (error) {
        res.status(401).send(error);
    }
}

const getItemGroup = async (req,res) => {
    const query = req.query.query;

    try {
        const itemgroup = await query 
        ? ItemGroup.find({name: { $regex: query, $options: "i" } })
        : ItemGroup.find();
        res.status(200).json(itemgroup);
    } catch (error) {
        res.status(500).send(error);
    }
}

module.exports = {addItemGroup, getItemGroup};