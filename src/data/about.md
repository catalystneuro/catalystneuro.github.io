---
title: "About CatalystNeuro"
---

## Our Mission

Neurophysiology data collection is exceptionally resource-intensive, requiring significant investment in skilled personnel, specialized equipment, and often involving animal subjects. Each dataset represents countless hours of careful experimentation and holds tremendous potential for advancing our understanding of the brain. Yet despite this value, sharing neurophysiology data remains a major challenge. Labs struggle with technical barriers in standardizing data formats, preserving critical metadata, and developing software that others can use. The result is redundant data collection across the field and isolated software development that limits scientific progress.

CatalystNeuro exists to solve this problem by developing core data sharing infrastructure and working directly with the researchers who contribute and reuse data. We build open-source tools and standards used across the field, and we provide specialized data and software engineering expertise so that labs can focus on scientific discovery. By helping researchers implement data standards, develop maintainable software, and create efficient processing pipelines, we ensure that valuable neurophysiology data can be easily shared and reused.

## Who We Are

We are a team of Research Software Engineers specializing in open data and open software for neurophysiology research. Our international team brings together neuroscientists and software developers who are passionate about building the technical infrastructure that connects data producers, tool developers, and researchers across the neuroscience community. We understand both the scientific challenges and the engineering solutions needed to make neurophysiology data truly accessible.

## Our Approach

CatalystNeuro is designed to complement academic labs by handling the data and software engineering challenges that often fall outside their core expertise. This allows researchers to concentrate on advancing and communicating scientific discoveries. Despite being a for-profit organization, we adhere to an open-source approach with permissive licensing for all software we develop, making our tools freely available to the entire scientific community. We build and maintain a comprehensive suite of open-source tools that enable labs to accelerate their analyses and streamline their data management processes.

## Our Services

### Data Standardization

In collaboration with NIH BRAIN Initiative-endorsed teams, we develop infrastructure that promotes collaboration across the neurophysiology community. We specialize in the [Neurodata Without Borders (NWB)](https://nwb.org) standard for neurophysiology data and work closely with the [DANDI Archive](https://dandiarchive.org), which provides free storage for terabytes of NWB-formatted neurophysiology data.

As core contributors to these projects, we create open-source software that makes these tools accessible:

- **[NWB Inspector](https://github.com/NeurodataWithoutBorders/nwbinspector)**: Scans NWB files for potential errors and best practice violations, generating comprehensive quality reports.
- **[NeuroConv](https://github.com/catalystneuro/neuroconv)**: Automates conversion from dozens of proprietary neurophysiology data formats to NWB.
- **[NWB GUIDE](https://github.com/NeurodataWithoutBorders/nwb-guide)**: A graphical interface that provides a code-free solution for data conversion.

We partner with individual labs to develop customized solutions, offering both virtual and in-person training as well as contracts for tailored development work.

### Software Engineering

We help labs integrate their existing analysis, visualization, and data management tools with the broader open science ecosystem via NWB and DANDI. Our team professionalizes research software through proper packaging, comprehensive testing, and thorough documentation, transforming prototype code into reliable, maintainable tools. We also design reproducible workflows for data processing and analysis, ensuring that research outputs can be shared and replicated across the scientific community.

We contribute to open-source analysis tools used across the neurophysiology community:

- **[SpikeInterface](https://github.com/SpikeInterface/spikeinterface)**: Provides a unified framework for running, comparing, and evaluating spike sorters. A member of our team is a core maintainer.
- **[VAME](https://github.com/EthoML/VAME)**: Uses deep learning to identify patterns in animal behavior. We develop the library and a desktop application with the Palop Lab at the Gladstone Institutes.
- **[GuPPy](https://github.com/LernerLab/GuPPy)**: Analyzes fiber photometry recordings, from artifact correction to peak detection. We work with the Lerner Lab at Northwestern University to make it easier to install, more reliable, and compatible with NWB.

### AI in Neuroscience

We leverage artificial intelligence and machine learning to accelerate neuroscience research. Our services include developing AI agents to automate repetitive processing steps, curating datasets for building neural foundation models, and providing training in agentic code generation. These capabilities enable labs to harness modern AI tools to streamline their research workflows and extract new insights from their data.

We also develop open-source AI tools for sharing and checking data:

- **[nwb-convert](/blog/nwb-convert-skill/)**: A skill for Claude Code that guides a lab through converting its data to NWB and publishing it on DANDI.
- **[Dandiset Metadata Assistant](https://medit.dandiarchive.org)**: A web application for improving the metadata of a dandiset with the help of an AI assistant. Users review every change before it is saved to the archive. Developed with the Flatiron Institute.
- **[Encore Science](https://encorescience.org)**: Uses AI agents to test whether a paper's key findings can be reproduced from its shared data. Results are published in a public registry, and labs can run the same checks on their own data with the `encore-science` Python package.
