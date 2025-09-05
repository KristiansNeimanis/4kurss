let set = document.getElementById("setup");
        let punch = document.getElementById("punchline");
        let data;
        (async function _try(){
            clearInterval()
            try {
                data = await _setup();
                showSetup(data);
            } catch (error) {
                showError('Kļūda ielādējot datus: ' + error.message);
            }
        })()

        async function _setup(){
            try {
                const Asetup = await fetch('https://v2.jokeapi.dev/joke/Any');
                if (!Asetup.ok) {
                    throw new Error('API kļūda: ' + Asetup.status);
                }
                return await Asetup.json();
            } catch (error) {
                throw error;
            }
        }

        function showSetup(data){
            set.innerHTML = data.setup.toString();
            
            
        }

        function delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

        document.getElementById("generate").addEventListener("click", (async function generate() {
            console.log("1");
            showSpinner();

            await delay(2000);

            punch.innerHTML = data.delivery.toString();
            setInterval('autoRefresh()', 5000);
        }));

        function showSpinner() {
            punch.innerHTML = `
                <div class="spinner"></div>
                <p class="loading-text">Notiek ielāde...</p>
            `;
        }

        function autoRefresh() {
            window.location = window.location.href;
        }

        function showError(message) {
            window.location = window.location.href;
    }
