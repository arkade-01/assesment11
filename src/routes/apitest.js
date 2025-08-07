const express = require('express');
const ethers = require('ethers')
require('dotenv').config();
const {SepoliaTestnet, contractAddress} = require('../config/constant')
const contractABI = require('../contract/abi.js')

const router = express.Router();

router.get('/',async (req, res, next) => {
    try {
        const provider = new ethers.providers.JsonRpcProvider(SepoliaTestnet)

        const contract = new ethers.Contract(contractAddress, contractABI, provider)
    
        const owner = await contract.getOwner()
    
        console.log(owner)

        res.json({
            success: true,
            data: owner
        })
    } catch (error) {
        console.error("An Error OCcured",error)
        res.status(500).json({
            success: false,
            error: error.message
        });

    }
})

module.exports = router