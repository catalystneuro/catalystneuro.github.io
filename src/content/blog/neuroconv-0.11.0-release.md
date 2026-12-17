---
title: "NeuroConv 0.11.0 Release"
date: "2026-12-17"
description: "NeuroConv 0.11.0 gives its interfaces one API for placing data on the session clock, reads events from electrophysiology, imaging, fiber photometry and operant behavior systems through one extraction framework, and adds 3D pose, motion capture, EthoVision and ethogram support for behavior."
image: "/images/software/neuroconv_logo_for_images.png"
readTime: "8 min read"
keywords: ["NeuroConv", "NWB", "neurophysiology", "data conversion", "temporal alignment", "synchronization", "events", "behavior", "pose estimation", "ethogram", "release"]
---

We are pleased to announce the release of [NeuroConv 0.11.0](https://pypi.org/project/neuroconv/). It covers everything since [v0.10.0](https://github.com/catalystneuro/neuroconv/releases/tag/v0.10.0), the last release we wrote about here. The main additions are one API for temporal alignment across interfaces, events from many acquisition systems through one framework, and new behavior formats. NeuroConv also runs on Python 3.14 and writes Zarr 3. Test it today:

```bash
pip install --upgrade neuroconv
```

NeuroConv now requires Python 3.11 or newer, `numpy>=2.0.0` and `pynwb>=4.2.0`.

## Temporal alignment

An NWB file is ready for analysis in part because all its modalities share one clock, so behavior and neural recordings can be compared directly. The cost is that the alignment has to be solved up front, when the file is built. To help with this, we developed a new [temporal alignment API](https://neuroconv.readthedocs.io/en/stable/user_guide/temporal_alignment.html) that works across all the supported modalities (electrophysiology, imaging, behavior and more) and is centered on the two cases we have found most common in neurophysiology:

**Gross alignment** moves a stream as a whole. For example, if every trial file starts near zero, you can place each trial at the time it began in the session. The spacing between samples and the durations of events within each trial stay the same.

![Three trial files start near zero. Shifting each to its own start time places the trials in order on the session clock and preserves the timing within each trial.](/images/blog/neuroconv-0110-trials-gross-alignment.png)

**Fine alignment** is needed when the offset changes over time. A camera and an electrophysiology system can start together and drift apart as the session goes on. NeuroConv uses synchronization pulses recorded by both systems to place each video frame on the recording clock.

![The same synchronization pulses appear at different times on the camera and recording clocks. After remapping, the pulses line up and the frames between them have new timestamps.](/images/blog/neuroconv-0110-camera-fine-alignment.png)

The same API works through converters, which bring the interfaces of a session together. Suppose you tracked a mouse's paw in the video and want to see the neural activity when the paw reached its highest point. The video and the pose estimates share the camera clock. If you group their interfaces in a converter, one call to `remap_times` aligns both to the neural recording.

![Inside the session converter, the neural recording sits above a converter named video_and_pose that holds the video frames and the pose estimates. At peak paw height the camera reads 600.00 seconds and the recording reads 600.06 seconds. One call on video_and_pose moves the frame and its pose estimate to 600.06 seconds. The recording keeps its original times.](/images/blog/neuroconv-0110-camera-converter.png)

Check the new [temporal alignment documentation](https://neuroconv.readthedocs.io/en/stable/user_guide/temporal_alignment.html) for more details!

### Synchronizing behavior video

Behavior video is usually recorded on its own clock, which makes it a common case of fine alignment. External video, internal video, pose estimation, audio, FicTrac and VAME now support `temporal_alignment`, so the frame pulses your acquisition system recorded can be handed to the video and the pose tracked on it. The DANNCE, Lightning Pose and Miniscope converters carry the alignment to their videos.

The how-to on [time aligning behavior videos](https://neuroconv.readthedocs.io/en/stable/how_to/align_external_video.html) works through free-running and triggered cameras, and single and split video files.

## Events

### A unified framework for event extraction

Acquisition systems store events in different ways. Take a rat that presses a lever twice. One system stores the voltage across the switch as an analog signal, and another samples the state of a digital line. A third writes a timestamped record at each change of the line, and a task program logs each finished press with its start and duration.

![Two lever presses of different lengths, stored four ways. As an analog signal, the voltage at every sample rises and falls with each press. As a sampled line, the file holds high or low at every sample. As change-triggered events, it holds four records, one at each rise and each fall. As logged events, it holds one row per press with its start and its duration.](/images/blog/neuroconv-0110-events-storage-forms.png)

NeuroConv now treats these four forms of storage as entry points into one pipeline with three operations. `signal_conditioning` turns an analog trace into a line, `event_detection` turns the changes of lines into events, and `event_selection` keeps the events with the values you list. An analog signal goes through conditioning and detection, sampled lines start at detection, and events that are already in the file can go straight to selection.

![The extraction pipeline. An analog trace becomes lines, the changes of lines become events, and selection keeps the events of one event type. Analog signals need conditioning and detection, sampled lines need detection, and logged events only optional selection.](/images/blog/neuroconv-0110-events-pipeline.png)

The pipeline is configured through one argument, `event_extraction_configuration`, which all the interfaces listed below take, so a configuration reads the same way whatever the format. For most formats it can be omitted, and the default follows what the vendor's reader counts as an event. The how-to on [configuring event extraction](https://neuroconv.readthedocs.io/en/stable/how_to/extract_events_from_signals.html) walks through each form of storage, and the how-to on [annotating events metadata](https://neuroconv.readthedocs.io/en/stable/how_to/annotate_events_metadata.html) covers describing the event types and their codes.

### A new batch of supported formats

We continue the work on events from the [previous release](/blog/neuroconv-0100-release), bringing the supported event formats from 6 to 17. Eleven formats are new, across electrophysiology, imaging, fiber photometry and operant behavior, and SpikeGLX and Intan read more than before, so the trial markers and TTL lines that travel with a recording are converted with it:

- [Open Ephys](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/events/openephys_events.html): the digital edges of each device and the Message Center text of binary recordings
- [Blackrock](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/events/blackrock_events.html): the digital inputs, comments, serial input bytes and recording start, stop, pause and resume events of `.nev` files
- [Neuralynx](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/events/neuralynx_events.html): the records of `.nev` event files, with the event id, the TTL port word and the event string
- [Plexon](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/events/plexon_events.html) and [Plexon2](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/events/plexon2_events.html): digital inputs and strobed words from `.plx` and `.pl2` files
- [SpikeGLX](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/events/spikeglx_events.html): events detected on the analog channels of the NIDQ board, next to its digital lines, and the sync line of each imec probe and OneBox
- [Intan](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/events/intan_events.html): events detected on the ADC inputs and outputs, next to the digital lines v0.10.0 already read
- [EDF+ and BDF+](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/events/edf_events.html): annotations, with their text and durations
- [Axon](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/events/axon_events.html): the tags of Axon Binary Format recordings
- [NeuroExplorer](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/events/neuroexplorer_events.html): event and marker variables of `.nex` and `.nex5` files
- [Inscopix](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/events/inscopix_gpio.html): the digital channels of `.gpio` files
- [MedPC](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/events/medpc_events.html): operant events such as nose pokes and rewards, whether each event type has its own variable or several are packed into one
- [pyPhotometry](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/events/pyphotometry_events.html): the digital lines carried inside `.ppd` files

## Behavior

Behavior is the most heterogeneous modality in neurophysiology, with nearly every tool writing its own format. One of the central goals of Neurodata Without Borders (NWB) is to make neurophysiology data easier to share and reuse across labs by standardizing how they are represented. In this release, we contribute to that effort with eight new behavior formats and expanded support for pose estimation and behavioral classification.

### Pose, motion capture and tracking

This release adds five interfaces for pose, motion capture and tracking. Pose is written with [`ndx-pose`](https://github.com/rly/ndx-pose). The extension [gained 3D pose](https://github.com/rly/ndx-pose/pull/57) this year through the work of Alessandra Trapani and Ryan Ly, so keypoints triangulated from several cameras, and the calibration of those cameras, now have a standard place in an NWB file. The new Anipose and DANNCE interfaces build on it, next to the 2D pose that NeuroConv already wrote for DeepLabCut, SLEAP and Lightning Pose. The new OptiTrack, Facemap and EthoVision XT interfaces add motion capture and tracking:

- [Anipose](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/behavior/anipose.html): triangulated 3D pose, the reprojection error and camera count of each point, and the calibrated cameras
- [DANNCE](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/behavior/dannce.html): 3D pose from DANNCE and social DANNCE, with the calibration of each camera, and a converter that adds the videos
- [OptiTrack](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/behavior/optitrack.html): the rigid bodies, skeletons and marker sets of Motive CSV exports
- [Facemap](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/behavior/facemap.html): pupil area, eye position and motion SVD
- [EthoVision XT](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/behavior/ethovision.html): a subject's track, from Excel workbooks or text exports

A pose container can now link to the video its keypoints were tracked from and record the camera model, and its keypoints can be annotated with the body part each one marks (see [ontology terms](#ontology-terms-with-herd) below). We also added a [guide to annotating pose metadata](https://neuroconv.readthedocs.io/en/stable/how_to/annotate_pose_metadata.html) to help users document key details often missing from the source files, such as the units and reference frame of the keypoint coordinates.

### Ethograms

Since v0.10.0, NeuroConv has added four interfaces that write ethograms: [BORIS](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/behavior/boris.html) and [EthoVision XT](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/behavior/ethovision.html) manual scoring for behavior scored by hand, and [keypoint-MoSeq](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/behavior/moseq_keypoints.html) and [B-SOiD](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/behavior/bsoid.html) for automated segmentation. They join [VAME](https://neuroconv.readthedocs.io/en/stable/conversion_examples_gallery/behavior/vame.html), which v0.10.0 already supported.

A lab studying mice might classify face washing and body licking as two forms of grooming. An ethogram is a catalogue of the behaviors a research group distinguishes and the criteria it uses to identify each one. NeuroConv uses [`ndx-ethogram`](https://github.com/catalystneuro/ndx-ethogram) to store the catalogue alongside the observations, preserving the definitions when the source files provide them.

In manual scoring, an observer might mark a lick as a point in time or record when a bout of grooming starts and stops. For BORIS, NeuroConv writes the project's coding scheme alongside the events the observer scored. For EthoVision XT manual scoring, we build on the [event support described above](#events) with `EthogramEvents`, a specialized events table that links the observations to the ethogram.

Automated behavioral segmentation tools such as keypoint-MoSeq, B-SOiD and VAME assign labels to video frames. NeuroConv records the labels in the catalogue, leaving the interpretation of numerical labels to the researchers. It groups consecutive frames with the same label into a bout and records its start and stop times in the same way as for manually scored bouts.

A shared ethogram helps researchers in a lab or field classify behavior consistently. [Hierarchical Event Descriptors (HED)](https://www.hedtags.org/) extend that across labs with a standardized vocabulary for describing events, so annotations from different datasets can be searched with the same terms. [`ndx-hed`](https://github.com/hed-standard/ndx-hed) brings it to NWB, where any table, such as trials or events, can carry a column of HED tags. We are moving NeuroConv in that direction, so that the trials and events it writes can carry these annotations.

## Ontology terms with HERD

A value such as "CA1" or "Mus musculus" is free text in an NWB file, and a reader has to guess what it refers to. NeuroConv can now write ontology terms and persistent identifiers next to those values. You state the terms in `metadata["ExternalResources"]`, and they are written into the file for:

- the species and strain of the subject, usually with an NCBITaxon term and an RRID
- anatomical locations, from electrodes and imaging planes to fiber photometry sites and virus injections, with terms from the Allen brain atlases or UBERON
- the keypoints of pose estimation skeletons, with the body part each one marks
- the experimenters, with their ORCID iDs, and the institution, with its ROR ID

NeuroConv writes the terms you state and does not look them up or guess them from free text. The new [ontology guide](https://neuroconv.readthedocs.io/en/stable/user_guide/ontology.html) covers the metadata and how to find a term.

This builds on work in other parts of the NWB ecosystem. The references are stored with HERD, the external resources data structure of HDMF described in [Avaylon et al.](https://arxiv.org/abs/2406.00063), and they travel inside the file because [PyNWB 4.0.0](https://nwb.org/news/pynwb-4.0.0-release/) added HERD as the `external_resources` field of `NWBFile`. The PyNWB tutorial on [linking to external resources](https://pynwb.readthedocs.io/en/stable/tutorials/general/plot_external_resources.html) and the NWB guide on [using ontologies and identifiers](https://nwb-overview.readthedocs.io/en/latest/external_resources_entity_guide.html) cover the approach in general.

## Zarr 3

The Zarr backend now writes Zarr 3, on Python 3.12 and newer. This builds on the work of the HDMF team in [hdmf-zarr 0.14](https://github.com/hdmf-dev/hdmf-zarr/releases/tag/0.14.0), which moved the Zarr storage of NWB to the Zarr 3 standard. Support in the rest of the ecosystem is being completed now: the DANDI client already validates Zarr 3 and Neurosift reads these files, and work is under way in the DANDI client, NWB Inspector and MatNWB.

For users, the main gain is sharding. A Zarr store keeps each chunk as its own file, so a large recording can turn into a very large number of small files, which are slow to copy and upload. With the new `shard_shape` option many chunks are grouped into one file and the number of files stays manageable. Files written this way are Zarr 3, so reading them requires hdmf-zarr 0.14 or newer. The HDF5 and Zarr backends are also configured in the same way now, and the [backend configuration guide](https://neuroconv.readthedocs.io/en/stable/user_guide/backend_configuration.html) covers the options for both.

## Other improvements

Other notable highlights: several sortings can now write into one units table, with a `sorting_name` column saying which output each unit came from, and several segmentations can write into one `PlaneSegmentation`, matching their ROIs by name. EDF recordings are written in physical units by default, since each EDF channel carries its own offset and an `ElectricalSeries` holds only one. See the [full changelog](https://github.com/catalystneuro/neuroconv/releases/tag/v0.11.0) for everything else, including the changes to what existing conversions write, and [open an issue](https://github.com/catalystneuro/neuroconv/issues) if a format you record is missing or does not behave the way you expect.
