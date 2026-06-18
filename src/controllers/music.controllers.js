const musicModel = require("../models/music.models");
const albumModel = require("../models/album.models");
const jwt = require("jsonwebtoken");
const { uploadFile } = require("../services/storage.service");

async function createMusic(req, res) {
  // CREATION OF A MUSIC
  const { title } = req.body;
  const file = req.file;

  const result = await uploadFile(file.buffer.toString("base64"));

  const music = await musicModel.create({
    uri: result.url,
    title,
    Artist: req.user.id,
  });
  res.status(201).json({
    message: "Music created Successfully",
    music: {
      id: music._id,
      uri: music.uri,
      title: music.title,
      artist: music.artist,
    },
  });
}

async function createAlbum(req, res) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "unauthorized" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "Artist") {
      return res
        .status(403)
        .json({ message: "You dont have access to create an album" });
    }

    const { title, musics } = req.body;
    const album = await albumModel.create({
      title,
      Artist: req.user.id,
      musics: musics,
    });

    res.status(201).json({
      message: "Album created successfully",
      album: {
        id: album._id,
        title: album.artist,
        musics: album.musics,
      },
    });
  } catch (err) {
    return res.status(401).json({ message: "unauthorized" });
  }
}

async function getAllMusics(req, res) {
  const musics = await musicModel
    .find()
    .limit(2)
    .skip(1)
    .populate("Artist", "username email");
  res.status(200).json({
    message: "fetched successfully",
    musics: musics,
  });
}
async function getAllAlbum(req, res) {
  const album = await albumModel
    .find()
    .select("title artist")
    .populate("Artist", "username email")
    .populate("musics");
  res.status(200).json({
    message: "album fetched successfully",
    album: album,
  });
}
async function getAlbumById(req, res) {
  const albumId = req.params.albumId;
  const album = await albumModel
    .findById(albumId)
    .populate("Artist", "username email")
    .populate("musics");
  return res.status(200).json({
    message: "Album Fetched successfully",
    album: album,
  });
}
module.exports = {
  createMusic,
  createAlbum,
  getAllMusics,
  getAllAlbum,
  getAlbumById,
};
