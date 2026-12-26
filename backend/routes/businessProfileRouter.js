import express from 'express';
import multer from 'multer';

import { requireAuth } from '../middleware/requireAuth.js';
import { uploadBusinessProfileImages } from '../middleware/cloudinaryUpload.js';
import { createBusinessProfile, getMyBusinessProfile, updateBusinessProfile } from '../controllers/businessProfileController.js';

const businessProfileRouter = express.Router();

businessProfileRouter.use(requireAuth);

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024, files: 3 },
    fileFilter: (req, file, cb) => {
        if (!file.mimetype.startsWith('image/')) {
            return cb(new multer.MulterError('LIMIT_UNEXPECTED_FILE', file.fieldname));
        }
        cb(null, true);
    },
});
const profileImageFields = upload.fields([
    { name: 'logoName', maxCount: 1 },
    { name: 'stampName', maxCount: 1 },
    { name: 'signatureNameMeta', maxCount: 1 },
]);

// create
businessProfileRouter.post(
    "/",
    profileImageFields,
    uploadBusinessProfileImages,
    createBusinessProfile
);

// to update
businessProfileRouter.put(
    "/:id",
    profileImageFields,
    uploadBusinessProfileImages,
    updateBusinessProfile
);

businessProfileRouter.get("/me", getMyBusinessProfile);

export default businessProfileRouter;
