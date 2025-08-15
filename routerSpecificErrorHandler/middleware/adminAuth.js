module.exports= (req, res, next) => {
    console.error('admin route error:',err.message)


    res.status(500).json({
        status: 'error',
        section:'admin',
        message: 'Internal Server Error',
    });
   };