import axios from 'axios';

const webapiService = {

    getNumber: async () => {
        const { data } = await axios.get('http://localhost:9999/api/number')
        return data.result;
    }

};

export default webapiService;