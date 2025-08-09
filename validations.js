import { body } from 'express-validator';

export const loginValidation = [
    body('email').isEmail().withMessage('Enter a valid email'),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long'),
];

export const registerValidation = [
    body('email').isEmail().withMessage('Enter a valid email'),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long'),
    body('fullName')
        .isLength({ min: 3 })
        .withMessage('Full name must be at least 3 characters long'),
    body('avatarUrl').optional().isURL().withMessage('Enter a valid URL'),
];

export const postCreateValidation = [
    body('title').isLength({ min: 3 }).isString().withMessage('Enter a title'),
    body('text').isLength({ min: 3 }).isString().withMessage('Enter a text'),
    body('tags')
        .isLength({ min: 3 })
        .optional()
        .isArray()
        .withMessage('Tags must be an array'),
    body('tags.*').isString().withMessage('Each tag must be a string'),
    body('imageUrl').optional().isString().withMessage('Enter a valid URL'),
];
