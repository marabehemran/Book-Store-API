const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const {verifyTokenAndAdmin}=require("../middlewares/verifyToken")
const {
  Author,
  validateCreateAuthor,
  validateUpdateAuthor,
} = require("../models/Authors");

/**
 * @desc Get all authors
 * @route /api/authors
 * @method GET
 * @access public
 */
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const authorList = await Author.find()
      .sort({ firstName: 1 })
      .select("firstName lastName -_id");
    res.status(200).json(authorList);
  }),
);

/**
 * @desc Get authors by id
 * @route /api/authors/:id
 * @method GET
 * @access public
 */

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const author = await Author.findById(req.params.id);
    if (author) {
      res.status(200).json(author);
    } else {
      res.status(404).json({ message: "author not found" });
    }
  }),
);

/**
 * @desc create new author
 * @route /api/authors/:id
 * @method POST
 * @access private (only amdin)
 */

router.post(
  "/",verifyTokenAndAdmin,
  asyncHandler(async (req, res) => {
    const { error } = validateCreateAuthor(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const author = new Author({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      nationality: req.body.nationality,
      image: req.body.image,
    });
    const result = await author.save();
    res.status(201).json(result); //201 status code = created succes
  }),
);

/**
 * @desc Update a author
 * @route /api/authors/:id
 * @method PUT
 * @access private (only admin)
 */
router.put(
  "/:id",verifyTokenAndAdmin,
  asyncHandler(async (req, res) => {
    const { error } = validateUpdateAuthor(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const author = await Author.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          firstName: req.body.firstName,
          lastName: req.body.lastName,
          nationality: req.body.nationality,
          image: req.body.image,
        },
      },
      { new: true },
    );
    res.status(200).json(author);
  }),
);
/**
 * @desc Delete a author
 * @route /api/authors/:id
 * @method Delete
 * @access private (only admin)
 */
router.delete(
  "/:id",verifyTokenAndAdmin,
  asyncHandler(async (req, res) => {
    const author = await Author.findById(req.params.id);
    if (author) {
      await Author.findByIdAndDelete(req.params.id);
      res.status(200).json({ message: "author has been deleted" });
    } else {
      res.status(404).json({ message: "author not found" });
    }
  }),
);

module.exports = router;
