FROM node:20-alpine
WORKDIR /opt/app
ADD package.json package.json
RUN npm install
ADD . .
RUN npm run build
CMD ["npm", "run", "start"]
EXPOSE 3000


#LABEL authors="DmitryKhiliuk"
#
#ENTRYPOINT ["top", "-b"]