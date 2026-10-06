/** Signal Info, illustrated: the route the picture took, and the reason. */
export function Readout() {
  return (
    <figure className="readout-wrap">
      <div className="readout" aria-label="Illustration of the Signal Info panel">
        <div className="readout__head">
          <span>Signal Info</span>
          <span className="readout__status">
            <i aria-hidden="true" />
            Direct Play
          </span>
        </div>
        <dl>
          <dt>Source</dt>
          <dd>Plex · Home server</dd>
          <dt>Route</dt>
          <dd>Direct Play · no conversion</dd>
          <dt>Video</dt>
          <dd>HEVC 2160p · HDR10 · 23.976</dd>
          <dt>Audio</dt>
          <dd>Dolby Digital 5.1 · passthrough</dd>
          <dt>Output</dt>
          <dd>Apple TV 4K · HDMI · 4K HDR</dd>
        </dl>
        <div className="readout__meters">
          <div className="meter">
            <small>Bitrate</small>
            <b>24.6 Mb/s</b>
          </div>
          <div className="meter">
            <small>Buffer</small>
            <b>12.4 s</b>
          </div>
          <div className="meter">
            <small>Drops</small>
            <b>0</b>
          </div>
        </div>
        <p className="readout__why">
          <b>Why Direct Play:</b> the device decodes HEVC and the container is compatible, so nothing is converted on
          the way to the screen.
        </p>
      </div>
      <figcaption className="figcap">Signal Info, illustrated. Vortex shows the chosen route and the reason.</figcaption>
    </figure>
  )
}
