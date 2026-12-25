import express from 'express';
import multer from 'multer';
import path from 'path'
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { requireAuth } from '../middleware/requireAuth.js';
import { createBusinessProfile, getMyBusinessProfile, updateBusinessProfile } from '../controllers/businessProfileController.js';

const businessProfileRouter = express.Router();

const backendDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const uploadDirectory = path.join(backendDirectory, 'uploads');
mkdirSync(uploadDirectory, { recursive: true });

businessProfileRouter.use(requireAuth);


// multer setup
const storage = multer.diskStorage({
    destination: (req, file, cb) =>{
        cb(null, uploadDirectory);
    },
    filename:(req, file, cb)=>{
       const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
       const ext = path.extname(file.originalname);
       cb(null, `business-${unique}${ext}`);
    },
    
});

const upload = multer({storage});

// create
businessProfileRouter.post(
    "/",
    upload.fields([
        {name: "logoName", maxCount:1},
        {name: "stampName", maxCount:1},
        {name: "signatureNameMeta", maxCount:1},

    ]),
    createBusinessProfile
);

// to update
businessProfileRouter.put(
    "/:id",
    upload.fields([
        {name: "logoName", maxCount:1},
        {name: "stampName", maxCount:1},
        {name: "signatureNameMeta", maxCount:1},
    ]),
    updateBusinessProfile
);

businessProfileRouter.get("/me", getMyBusinessProfile);

export default businessProfileRouter;
