to run: 
1. download the zip file to train. url
    - drive: https://drive.google.com/file/d/1Wx9P1In5iJCJOf7c0zPYefGSBE7To478/view?usp=sharing
    - or, kaggle: https://www.kaggle.com/datasets/shaunthesheep/microsoft-catsvsdogs-dataset
2. unzip train.zip.
3. run node create_embeddings.js, this generates the embeddings/ directory containing the embedding files.
4. run node process_embeddings.js, this script merges all embedding files into a single embeddings.json. It also extract the image number, assigns a dataset split (test below 500 images and train otherwise) and class label (cat or dog).
5. run node classifier.js to k-NN classify all images from embbeddings.json and report the accuracy.