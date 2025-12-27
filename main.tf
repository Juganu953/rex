terraform {
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 5.0"
    }
  }
}

provider "google" {
  project = "arex-ltd-42154393-a701b"
  region  = "us-central1"
}
