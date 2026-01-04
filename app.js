const input = document.querySelector(".city-input");
const button = document.querySelector(".search-btn");
const cityName = document.querySelector(".city-name");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");
const loading = document.querySelector(".loading");

button.addEventListener("click", async () => {
  const city = input.value.trim();

  if (city === "") {
    alert("請輸入城市名稱");
    return;
  }

  // 🔄 開啟 Loading
  loading.style.display = "block";
  button.disabled = true;
  button.textContent = "查詢中...";
  const API_KEY = "a67bf00855da2e7ce4bb11bcabd081ed";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=zh_tw`;

  try {
    const response = await fetch(url); // 向API取資料
    const data = await response.json();
    if (data.cod != 200) {
      alert("找不到這個城市");
      return;
    }
    cityName.textContent = data.name;
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    description.textContent = data.weather[0].description;
  } catch (error) {
    alert("天氣服務發生錯誤");
  } finally {
    // 🔚 不管成功或失敗，都關掉 Loading
    loading.style.display = "none";
    button.disabled = false;
    button.textContent = "查詢天氣";
  }
});
