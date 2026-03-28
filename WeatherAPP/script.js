const url = 'https://weather-api-by-any-city.p.rapidapi.com/weather/London';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-host': 'weather-api-by-any-city.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.text();
	console.log(result);
} catch (error) {
	console.error(error);
}