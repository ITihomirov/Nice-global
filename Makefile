# Variables passed in by the build server
# BUILD_NUMBER = The current build number
# DOCKER_REGISTRY = The docker registry to push images to
# HELM_PUBLISHER = The web service to upload helm charts to
# OCTOPUS_ENVIRONMENT = The octopus environment to deploy to
# OCTOPUS_SERVER = The octopus server
# OCTOPUS_API_KEY = API key for Octopus user

# My variables
IMAGE_NAME = nice-site
VERSION_NUMBER = 1.0

# Docker image vars
IMAGE_TAG = $(VERSION_NUMBER).$(BUILD_NUMBER)
FULL_IMAGE = $(DOCKER_REGISTRY)/$(IMAGE_NAME):$(IMAGE_TAG)

# Helm charts
HELM_DEPLOY_CHART = $(IMAGE_NAME)-$(IMAGE_TAG).tgz

.PHONY: build
build:
	docker rmi -f $(IMAGE_NAME) || true
	docker build --pull --tag $(IMAGE_NAME) .

.PHONY: docker-publish build
docker-publish: build
	docker tag $(IMAGE_NAME) $(FULL_IMAGE)
	docker push $(FULL_IMAGE)

.PHONY: helm-tag docker-publish
helm-tag: docker-publish
	yq eval '.appVersion = "$(IMAGE_TAG)"' ./helm/$(IMAGE_NAME)/Chart.yaml --inplace
	yq eval '.image.tag = "$(IMAGE_TAG)"' ./helm/$(IMAGE_NAME)/values.yaml --inplace

.PHONY: helm-package helm-tag
helm-package: helm-tag
	mkdir -p ./out
	helm package --destination ./out --version $(IMAGE_TAG) ./helm/$(IMAGE_NAME)

.PHONY: helm-publish helm-package
helm-publish: helm-package
	helm cm-push ./out/$(HELM_DEPLOY_CHART) $(HELM_REPO)

.PHONY: deploy helm-publish
deploy: helm-publish
	octo create-release --project="$(IMAGE_NAME)" --version="$(IMAGE_TAG)" --packageversion="$(IMAGE_TAG)" --deployto=$(OCTOPUS_ENVIRONMENT) --progress --waitfordeployment --server $(OCTOPUS_SERVER) --apiKey $(OCTOPUS_API_KEY)
