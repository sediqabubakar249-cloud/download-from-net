const url = 'https://imdb236.p.rapidapi.com/api/imdb/cast/nm0000190/titles';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '987ed01a89msh9efd451162e6fcdp1d9fd9jsndd5bd214a456',
		'x-rapidapi-host': 'imdb236.p.rapidapi.com'
	}
};
async function fetchTitles() {
	try {
		const response = await fetch(url, options);
		const result = await response.text();gi
		console.log(result);
	}
	catch (error) {
		console.error(error);
	}
}
