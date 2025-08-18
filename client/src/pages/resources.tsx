export default function ResourcesPage() {
  return (
    <main className="py-12 px-4 max-w-5xl mx-auto">
      {/* Title */}
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4">MOAI Syllabus</h1>
        <p className="text-lg text-gray-700">
          The Moroccan Olympiad in Artificial Intelligence (MOAI) follows the official syllabus of the International Olympiad in Artificial Intelligence (IOAI), ensuring alignment with international standards. 
          The syllabus is designed to balance theoretical foundations with practical skills, preparing students for both national and international AI challenges.
        </p>
      </header>

      {/* Topic Classifications */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Topic Classifications</h2>
        <p className="mb-3">Topics are categorized into three sections:</p>
        <ul className="list-disc ml-6 space-y-1">
          <li><strong>Theory:</strong> Understanding the underlying principles and concepts of AI.</li>
          <li><strong>Practice:</strong> Applying AI methods using programming and tools.</li>
          <li><strong>Both:</strong> Integrating theoretical knowledge with practical implementation.</li>
        </ul>
      </section>

      {/* Section 1 */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Section 1: Foundational Skills & Classical Machine Learning</h2>
        <ul className="list-disc ml-6 space-y-1">
          <li><strong>Programming Fundamentals</strong>
            <ul className="list-disc ml-6">
              <li>Python Basics: loops, functions, etc. (Practice)</li>
              <li>Data Handling: NumPy and Pandas (Practice)</li>
              <li>Data Visualization: Matplotlib and Seaborn (Practice)</li>
              <li>Machine Learning Libraries: Scikit-learn (Practice)</li>
              <li>PyTorch Basics (Practice)</li>
              <li>Tensor Manipulation (Practice)</li>
              <li>Reproducibility: setting seeds, device management (Practice)</li>
              <li>Training Models on CPU and GPU (Practice)</li>
              <li>Experiment Tracking: Weights and Biases (Practice)</li>
            </ul>
          </li>
          <li><strong>Supervised Learning</strong>
            <ul className="list-disc ml-6">
              <li>Linear Regression (Both)</li>
              <li>Logistic Regression (Both)</li>
              <li>K-Nearest Neighbors (Both)</li>
              <li>Decision Trees (Both)</li>
              <li>Random Forests (Practice)</li>
              <li>Gradient Boosting (Practice)</li>
              <li>Support Vector Machines (Both)</li>
            </ul>
          </li>
          <li><strong>Unsupervised Learning</strong>
            <ul className="list-disc ml-6">
              <li>K-Means Clustering (Both)</li>
              <li>Principal Component Analysis (Both)</li>
              <li>Dimensionality Reduction: t-SNE, MAP (Practice)</li>
              <li>DBSCAN Clustering (Practice)</li>
              <li>Hierarchical Clustering (Practice)</li>
            </ul>
          </li>
          <li><strong>Evaluation</strong>
            <ul className="list-disc ml-6">
              <li>Model Evaluation Metrics: Accuracy, Precision, Recall, F1-Score (Both)</li>
              <li>Underfitting and Overfitting (Theory)</li>
              <li>Hyperparameter Tuning (Practice)</li>
              <li>Cross-Validation (Practice)</li>
              <li>Confusion Matrix and ROC Curve (Both)</li>
            </ul>
          </li>
        </ul>
      </section>

      {/* Section 2 */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Section 2: Neural Networks & Deep Learning</h2>
        <ul className="list-disc ml-6 space-y-1">
          <li><strong>Neural Networks</strong>
            <ul className="list-disc ml-6">
              <li>Perceptron Basics (Both)</li>
              <li>Gradient Descent (Both)</li>
              <li>Backpropagation (Both)</li>
              <li>Activation Functions: ReLU, Sigmoid, Tanh (Both)</li>
              <li>Cost Functions: MSE, MAE, Cross Entropy (Both)</li>
            </ul>
          </li>
          <li><strong>Deep Learning Techniques</strong>
            <ul className="list-disc ml-6">
              <li>Multi-Layer Perceptrons (Both)</li>
              <li>Optimization Methods: SGD, Mini-Batch Gradient Descent (Both)</li>
              <li>Momentum Methods: Adam, AdamW (Practice)</li>
              <li>Adaptive Learning Rates (Practice)</li>
              <li>Convergence and Learning Rates (Both)</li>
              <li>Regularization Techniques: Weight Regularization, Early Stopping, Dropout, Gaussian Noise (Practice)</li>
              <li>Weight Initialization (Practice)</li>
              <li>Batch Normalization (Practice)</li>
              <li>Autoencoders and Sparse Encoders (Practice)</li>
            </ul>
          </li>
        </ul>
      </section>

      {/* Section 3 */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Section 3: Computer Vision</h2>
        <ul className="list-disc ml-6 space-y-1">
          <li>Convolutional Layers (Both)</li>
          <li>Pooling Techniques: Max, Average (Both)</li>
          <li>Basic Image Classification (Both)</li>
          <li>Object Detection Basics: YOLO, SSD (Practice)</li>
          <li>Image Segmentation Basics: U-Net (Practice)</li>
          <li>Transfer Learning: ResNet, MobileNet (Practice)</li>
          <li>Image Augmentation Techniques (Practice)</li>
          <li>Feature Extraction Using Pre-Trained Models (Practice)</li>
          <li>Introduction to GANs (Practice)</li>
          <li>Self-Supervised Learning for Vision (Practice)</li>
          <li>Vision Transformers (Practice)</li>
          <li>CLIP and Multimodal Learning (Practice)</li>
          <li>Generative Models: Stable Diffusion, DALL·E (Practice)</li>
        </ul>
      </section>

      {/* Section 4 */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Section 4: Natural Language Processing (NLP)</h2>
        <ul className="list-disc ml-6 space-y-1">
          <li>Word Embeddings: Word2Vec, GloVe (Practice)</li>
          <li>Transformers Basics and Attention Mechanism (Both)</li>
          <li>Text Classification (Practice)</li>
          <li>Pre-trained NLP Models: BERT, GPT (Practice)</li>
          <li>Question Answering with Pre-trained Models (Practice)</li>
          <li>Introduction to Large Language Models (Practice)</li>
          <li>Building Simple Chatbots Using NLP (Practice)</li>
          <li>Model Fine-Tuning: LoRA, Adapters (Practice)</li>
          <li>LLM Agents Basics (Practice)</li>
        </ul>
      </section>

      {/* Notes */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Notes</h2>
        <ul className="list-disc ml-6 space-y-1">
          <li><strong>Programming Language:</strong> Prior programming experience (preferably Python) is helpful but not mandatory. Tasks are designed to be accessible to students with varying coding proficiency.</li>
          <li><strong>Task Formats:</strong> Problems may include theoretical questions, coding tasks, data analysis, and real-world scenarios.</li>
          <li><strong>Resources:</strong> Participants are encouraged to explore online tutorials, courses, and documentation to supplement their learning.</li>
          <li>For further details and updates, please refer to the official IOAI syllabus.</li>
        </ul>
      </section>

      <footer className="text-sm text-gray-500 text-center mt-12">
        © 2025 MOAI – Moroccan Olympiad in Artificial Intelligence
      </footer>
    </main>
  );
}
