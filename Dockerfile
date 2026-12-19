FROM nginx:alpine
COPY index.html courses.html admissions.html about.html contact.html /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets/
EXPOSE 80
