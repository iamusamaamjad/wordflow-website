FROM nginx:alpine
COPY index.html          /usr/share/nginx/html/
COPY styles.css          /usr/share/nginx/html/
COPY script.js           /usr/share/nginx/html/
COPY sitemap.xml         /usr/share/nginx/html/
COPY robots.txt          /usr/share/nginx/html/
COPY googlee50254f1084bdc4c.html /usr/share/nginx/html/
COPY google96c7922f90f30bc9.html /usr/share/nginx/html/
COPY favicon.svg         /usr/share/nginx/html/
COPY llms.txt            /usr/share/nginx/html/
COPY images/             /usr/share/nginx/html/images/
COPY about/              /usr/share/nginx/html/about/
COPY contact/            /usr/share/nginx/html/contact/
COPY privacy-policy/     /usr/share/nginx/html/privacy-policy/
COPY terms/              /usr/share/nginx/html/terms/
COPY hotel-ai-agent/     /usr/share/nginx/html/hotel-ai-agent/
COPY clinic-ai-agent/    /usr/share/nginx/html/clinic-ai-agent/
COPY restaurant-ai-agent/ /usr/share/nginx/html/restaurant-ai-agent/
COPY ecommerce-ai-agent/ /usr/share/nginx/html/ecommerce-ai-agent/
COPY real-estate-ai-agent/ /usr/share/nginx/html/real-estate-ai-agent/
COPY blog/               /usr/share/nginx/html/blog/
COPY services/           /usr/share/nginx/html/services/
COPY pricing/            /usr/share/nginx/html/pricing/
COPY whatsapp-api/       /usr/share/nginx/html/whatsapp-api/
COPY nginx.conf          /etc/nginx/conf.d/default.conf
EXPOSE 80
