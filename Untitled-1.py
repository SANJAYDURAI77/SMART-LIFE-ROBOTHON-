import os, io, zipfile, urllib.request, warnings, json
import numpy as np
import pandas as pd
import seaborn as sns
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches

from sklearn.model_selection import train_test_split, StratifiedKFold, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.metrics import classification_report, confusion_matrix, roc_auc_score, RocCurveDisplay, accuracy_score, ConfusionMatrixDisplay
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier, AdaBoostClassifier
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier
from sklearn.naive_bayes import GaussianNB

warnings.filterwarnings('ignore')
SAVE_DIR = './'
np.random.seed(42)

class WholesaleML:
    def __init__(self):
        self.feats = ['Fresh', 'Milk', 'Grocery', 'Frozen', 'Detergents_Paper', 'Delicassen']
        self.models = {
            'Logistic Regression':  LogisticRegression(max_iter=1000, random_state=42),
            'Decision Tree':        DecisionTreeClassifier(max_depth=5, random_state=42),
            'Random Forest':        RandomForestClassifier(n_estimators=200, random_state=42),
            'Gradient Boosting':    GradientBoostingClassifier(n_estimators=150, random_state=42),
            'AdaBoost':             AdaBoostClassifier(n_estimators=100, random_state=42),
            'SVM (RBF)':            SVC(kernel='rbf', probability=True, random_state=42),
            'K-Nearest Neighbors':  KNeighborsClassifier(n_neighbors=7),
            'Naive Bayes':          GaussianNB(),
        }

    def load_data(self):
        url = "https://archive.ics.uci.edu/static/public/292/wholesale+customers.zip"
        print("Downloading real UCI dataset...")
        try:
            with urllib.request.urlopen(url) as r:
                with zipfile.ZipFile(io.BytesIO(r.read())) as z:
                    self.df = pd.read_csv(z.open("Wholesale customers data.csv"))
        except Exception:
            self.df = pd.read_csv("Wholesale customers data.csv")
            
        self.X_train, self.X_test, self.y_train, self.y_test = train_test_split(
            self.df[self.feats], self.df['Channel'], test_size=0.2, random_state=42, stratify=self.df['Channel']
        )
        print(f"Dataset: {len(self.df)} rows | Horeca={sum(self.df['Channel']==1)} Retail={sum(self.df['Channel']==2)}")
        print(f"Train={len(self.X_train)} Test={len(self.X_test)}\n")

    def plot_eda(self):
        colors, labels = {1: '#2196F3', 2: '#E53935'}, {1: 'Horeca', 2: 'Retail'}
        
        # ââ Fig 1: Distributions ââ
        fig, axes = plt.subplots(2, 3, figsize=(14, 8))
        fig.suptitle('Annual Spending Distribution by Channel (log scale)', fontweight='bold')
        for ax, feat in zip(axes.flatten(), self.feats):
            for ch in [1, 2]:
                ax.hist(np.log1p(self.df[self.df['Channel']==ch][feat]), bins=30, alpha=0.65, color=colors[ch], label=labels[ch])
            ax.set_title(feat, fontweight='bold')
        plt.tight_layout()
        plt.savefig(SAVE_DIR+'fig1_distributions.png', dpi=130)
        plt.close()

        # ââ Fig 2: Correlation ââ
        fig, ax = plt.subplots(figsize=(7,5))
        sns.heatmap(self.df[self.feats].corr(), mask=np.triu(np.ones_like(self.df[self.feats].corr(), dtype=bool)), annot=True, fmt='.2f', cmap='Blues', ax=ax)
        ax.set_title('Feature Correlation Matrix', fontweight='bold')
        plt.tight_layout()
        plt.savefig(SAVE_DIR+'fig2_correlation.png', dpi=130)
        plt.close()

        # ââ Fig 3: Boxplots ââ
        fig, axes = plt.subplots(2, 3, figsize=(14, 7))
        for ax, feat in zip(axes.flatten(), self.feats):
            plot_df = pd.DataFrame({'value': np.log1p(self.df[feat]), 'Channel': self.df['Channel'].map({1:'Horeca', 2:'Retail'})})
            sns.boxplot(data=plot_df, x='Channel', y='value', ax=ax, palette={'Horeca':'#2196F3','Retail':'#E53935'})
            ax.set_title(feat, fontweight='bold')
        plt.tight_layout()
        plt.savefig(SAVE_DIR+'fig3_boxplots.png', dpi=130)
        plt.close()

    def train_and_eval(self):
        cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
        self.results = {}
        
        for name, clf in self.models.items():
            pipe = Pipeline([('scaler', StandardScaler()), ('clf', clf)])
            cv_scores = cross_val_score(pipe, self.X_train, self.y_train, cv=cv, scoring='accuracy')
            pipe.fit(self.X_train, self.y_train)
            
            y_pred, y_proba = pipe.predict(self.X_test), pipe.predict_proba(self.X_test)[:, 1]
            self.results[name] = {
                'pipe': pipe, 'cv_mean': cv_scores.mean(), 'cv_std': cv_scores.std(),
                'acc': accuracy_score(self.y_test, y_pred), 'auc': roc_auc_score(self.y_test, y_proba),
                'y_pred': y_pred, 'y_proba': y_proba, 'report': classification_report(self.y_test, y_pred, output_dict=True, zero_division=0)
            }
            print(f"{name:25s}  CV={cv_scores.mean():.3f}Â±{cv_scores.std():.3f}  Test={self.results[name]['acc']:.3f}  AUC={self.results[name]['auc']:.3f}")

    def plot_eval(self):
        summary = pd.DataFrame({
            'Classifier': list(self.results.keys()),
            'CV Accuracy': [r['cv_mean'] for r in self.results.values()],
            'Test Accuracy': [r['acc'] for r in self.results.values()],
            'AUC': [r['auc'] for r in self.results.values()],
        }).sort_values('Test Accuracy', ascending=False).reset_index(drop=True)

        # ââ Fig 4: Performance Comparison ââ
        fig, ax = plt.subplots(figsize=(12, 5))
        x, w = np.arange(len(summary)), 0.26
        ax.bar(x-w, summary['CV Accuracy'], width=w, label='CV Accuracy', color='#2196F3', alpha=0.88)
        ax.bar(x, summary['Test Accuracy'], width=w, label='Test Accuracy', color='#4CAF50', alpha=0.88)
        ax.bar(x+w, summary['AUC'], width=w, label='ROC-AUC', color='#FF9800', alpha=0.88)
        ax.set_xticks(x)
        ax.set_xticklabels(summary['Classifier'], rotation=28, ha='right')
        ax.set_ylim(0.5, 1.05)
        ax.legend()
        plt.tight_layout()
        plt.savefig(SAVE_DIR+'fig4_comparison.png', dpi=130)
        plt.close()

        # ââ Fig 5: ROC Curves ââ
        fig, ax = plt.subplots(figsize=(8, 6))
        cmap = plt.colormaps.get_cmap('tab10')
        for i, (name, r) in enumerate(self.results.items()):
            RocCurveDisplay.from_predictions(self.y_test, r['y_proba'], name=f"{name} ({r['auc']:.2f})", pos_label=2, ax=ax, color=cmap(i), lw=1.6)
        ax.plot([0,1],[0,1],'k--',lw=1)
        plt.tight_layout()
        plt.savefig(SAVE_DIR+'fig5_roc.png', dpi=130)
        plt.close()

        # ââ Fig 6: Confusion Matrices (Top 4) ââ
        top4 = summary['Classifier'].head(4).tolist()
        fig, axes = plt.subplots(1, 4, figsize=(16, 4))
        for ax, name in zip(axes, top4):
            cm = confusion_matrix(self.y_test, self.results[name]['y_pred'], labels=[1,2])
            ConfusionMatrixDisplay(cm, display_labels=['Horeca','Retail']).plot(ax=ax, colorbar=False, cmap='Blues')
            ax.set_title(name, fontsize=9, fontweight='bold')
        plt.tight_layout()
        plt.savefig(SAVE_DIR+'fig6_confmat.png', dpi=130)
        plt.close()

        # ââ Fig 7: Feature Importances (Random Forest) ââ
        fi = self.results['Random Forest']['pipe'].named_steps['clf'].feature_importances_
        fi_df = pd.DataFrame({'Feature': self.feats, 'Importance': fi}).sort_values('Importance')
        fig, ax = plt.subplots(figsize=(7,4))
        ax.barh(fi_df['Feature'], fi_df['Importance'], color='#2196F3', alpha=0.85)
        plt.tight_layout()
        plt.savefig(SAVE_DIR+'fig7_feature_importance.png', dpi=130)
        plt.close()

        # Export outputs
        print("\n===== RESULTS SUMMARY =====")
        print(summary.to_string(index=False))
        summary.to_csv(SAVE_DIR+'results_summary.csv', index=False)
        
        report_data = {
            name: {
                'cv_mean': float(r['cv_mean']), 'cv_std': float(r['cv_std']),
                'test_acc': float(r['acc']), 'auc': float(r['auc']),
                'precision_1': float(r['report']['1']['precision']), 'recall_1': float(r['report']['1']['recall']), 'f1_1': float(r['report']['1']['f1-score']),
                'precision_2': float(r['report']['2']['precision']), 'recall_2': float(r['report']['2']['recall']), 'f1_2': float(r['report']['2']['f1-score']),
            } for name, r in self.results.items()
        }
        with open(SAVE_DIR+'report_data.json','w') as f:
            json.dump(report_data, f, indent=2)
        print("\nAll outputs saved.")

if __name__ == "__main__":
    ml = WholesaleML()
    ml.load_data()
    ml.plot_eda()
    ml.train_and_eval()
    ml.plot_eval()