(function() {
    // Hardcoded list of blocking rules
    const redirectRules = [
        {
            match: "youtube.com/shorts/",
            redirect: "https://www.youtube.com/"
        },
        {
            match: "linkedin.com/feed/",
            redirect: "https://www.linkedin.com/in/abhishek-anand-jha-4b3477188/"
        }
    ];

    let lastUrl = location.href;

    // Check every 500ms for URL change
    setInterval(() => {
        if (location.href !== lastUrl) {
            lastUrl = location.href;
            checkAndRedirect(location.href);
        }
    }, 500);

    function checkAndRedirect(url) {
        for (let rule of redirectRules) {
            if (url.includes(rule.match)) {
                window.location.href = rule.redirect;
                setTimeout(() => {
                    freezePage();
                }, 1000);
                break;
            }
        }
    }

    function freezePage() {
        const overlay = document.createElement("div");
        overlay.style.position = "fixed";
        overlay.style.top = "0";
        overlay.style.left = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.backgroundColor = "rgba(0,0,0,0.5)";
        overlay.style.zIndex = "999999";
        overlay.style.display = "flex";
        overlay.style.justifyContent = "center";
        overlay.style.alignItems = "center";
        overlay.style.color = "#fff";
        overlay.style.fontSize = "24px";
        overlay.innerText = "Blocked for 1 minute...";
        document.body.appendChild(overlay);

        setTimeout(() => {
            overlay.remove();
        }, 60000);
    }
})();



// How This Works Now
// 	1.	Redirect Rules are hardcoded — works instantly after installing
// 	2.	background.js catches both:
// 	•	Page reloads (onCommitted)
// 	•	SPA navigation (onHistoryStateUpdated)
// 	3.	content.js runs in every tab:
// 	•	Checks URL every 0.5s for changes
// 	•	If it matches any rule → redirect + freeze page for 1 minute
// 	4.	Works for YouTube Shorts, LinkedIn Feed, and can scale by adding new rules

// ⸻
