from flask import Flask, request, jsonify
import joblib
import pandas as pd

app = Flask(__name__)

# Carregar pipeline completo (preprocess + modelo)
try:
    modelo = joblib.load("modelo_final.pkl")
    print("Pipeline carregado com sucesso!")
    if hasattr(modelo, "classes_"):
        print("Ordem das classes:", modelo.classes_)
except Exception as e:
    raise RuntimeError(f"Erro ao carregar modelo_final.pkl: {e}")

# Colunas esperadas (iguais ao treino)
FEATURE_COLS = [
    "gender", "age", "hypertension", "heart_disease",
    "smoking_history", "bmi", "HbA1c_level", "blood_glucose_level"
]

@app.get("/")
def home():
    return jsonify({"message": "API Flask rodando com pipeline completo!"})

@app.post("/predict")
def predict():
    try:
        dados = request.get_json(silent=True)
        if dados is None:
            return jsonify({"error": "Envie JSON no corpo da requisição."}), 400

        # Aceita um paciente (dict) ou lote (lista de dicts)
        if isinstance(dados, dict):
            entradas = [dados]
        elif isinstance(dados, list):
            if not all(isinstance(x, dict) for x in dados):
                return jsonify({"error": "A lista deve conter objetos JSON (dicts)."}), 400
            entradas = dados
        else:
            return jsonify({"error": "Formato inválido: envie um objeto JSON ou lista de objetos."}), 400

        # Validação de campos obrigatórios
        faltando_por_item = []
        for idx, item in enumerate(entradas):
            missing = [c for c in FEATURE_COLS if c not in item]
            if missing:
                faltando_por_item.append({"index": idx, "missing_fields": missing})
        if faltando_por_item:
            return jsonify({
                "error": "Campos obrigatórios ausentes em um ou mais itens.",
                "details": faltando_por_item,
                "required_fields": FEATURE_COLS
            }), 400

        # Monta DataFrame na ordem do treino
        X = pd.DataFrame(entradas, columns=FEATURE_COLS)

        # Predição
        y_pred = modelo.predict(X)
        if hasattr(modelo, "predict_proba"):
            y_proba = modelo.predict_proba(X)[:, 1]
        else:
            y_proba = [None] * len(y_pred)

        # Resposta: eco do input + predição + prob arredondada (4 casas)
        resultados = []
        for i, row in enumerate(entradas):
            prob = None if y_proba[i] is None else round(float(y_proba[i]), 4)
            resultados.append({
                "input": row,  # eco dos dados recebidos
                "predicao": int(y_pred[i]),
                "diagnostico": "Alto Risco" if y_pred[i] == 1 else "Baixo Risco",
                "prob_diabetes": prob
            })

        return jsonify({"qtd": len(resultados), "resultados": resultados})

    except Exception as e:
        return jsonify({"error": f"Erro na previsão: {e}"}), 500

if __name__ == "__main__":
    # Em produção: debug=False e usar WSGI (gunicorn/uwsgi)
    app.run(host="0.0.0.0", port=5000, debug=True)
