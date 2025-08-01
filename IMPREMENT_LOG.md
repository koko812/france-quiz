### \[2025-08-01] フランス豆知識クイズアプリの初期実装（React Native + Expo）

* **実装内容：**

  * `npx create-expo-app france-quiz --template blank` にて Expo アプリを作成。
  * `@react-navigation/native` + `@react-navigation/native-stack` による画面遷移の導入。
  * 3つの画面（`HomeScreen`, `QuizScreen`, `ResultScreen`）を作成し、`App.js`でルーティング定義。
  * `QuizScreen.js` にてクイズ進行ロジックを実装（問題表示・選択肢・スコア計算・画面遷移）。
  * 外部ファイル（`data/questions.js`）からクイズデータを読み込む構成に。
  * `ResultScreen.js` にて `route.params` からスコアと合計数を受け取り、結果を表示。
  * `ResultScreen` では再挑戦（`navigation.replace()`）とホームに戻る（`navigation.popToTop()`）のボタンを設置。

* **疑問と学び：**

  * **`navigation` と `route.params` の違い**について：

    * `navigation`: 画面遷移を制御するためのオブジェクト（`navigate`, `replace`, `popToTop` など）。
    * `route.params`: 遷移元から渡された値を受け取るオブジェクト（クイズ結果など）。
    * 実例を通して、画面間で状態を引き継ぐ方法を理解。
  * **Expo Go で動かない問題**：

    * フリーWi-Fi下で接続困難だったため、Android Emulator（Android Studio）での起動に切り替え。

* **試行錯誤した点：**

  * `npx expo start --android` でエミュレータが認識されないエラーに遭遇。

    * 対策として Android Studio の AVD マネージャーからエミュレータを手動起動。
  * クイズの画面設計において、選択肢を `TouchableOpacity` で実装し、選択時にスコア加算と次の問題へ遷移するロジックを構築。
  * クイズの最終問題に到達後、自動的にリザルト画面に遷移させる処理を `handleAnswer()` に組み込んだ。

* **次のステップ：**

  * `HomeScreen` にスタートボタンを配置して、クイズ開始との連携を実装。
  * クイズデータを `.json` ではなく、将来的に外部 API から取得する構想（REST API or Firebaseなど）。
  * UI デザインを向上させるため、`react-native-paper` などのコンポーネントライブラリ導入も検討。
  * 各画面でのローディング状態・アニメーション・タイマー付きクイズなどの追加。

---

