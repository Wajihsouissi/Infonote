/**
 * AssetMedia
 * --------------------------------------------------------------------------
 * Drop-in replacements for `<img>` and `<video>` that understand an
 * `asset:<id>` reference as well as an ordinary URL.
 *
 * Every render path that used to point straight at `block.content` goes
 * through one of these, because content is now a reference and reading it
 * takes a trip to IndexedDB. They keep the caller's className and style while
 * the read is in flight so the layout never shifts, and say something useful
 * instead of showing a broken-image glyph when the bytes are gone.
 */
import { useState, type CSSProperties, type ImgHTMLAttributes, type VideoHTMLAttributes } from 'react';
import { useAssetUrl } from './useAssetUrl';
import styles from './AssetMedia.module.css';

interface PlaceholderProps {
    className?: string;
    style?: CSSProperties;
}

const Pending = ({ className, style }: PlaceholderProps) => (
    <span className={[styles.pending, className].filter(Boolean).join(' ')} style={style} aria-hidden="true" />
);

const Missing = ({ className, style, message = 'This file is not stored on this device.' }: PlaceholderProps & { message?: string }) => (
    <span className={[styles.missing, className].filter(Boolean).join(' ')} style={style} role="img" aria-label={message} data-media-unavailable="">
        {message}
    </span>
);

/** The bytes are here but the browser cannot decode them (corrupt or unsupported
 * format). Remembered per URL, so replacing the file clears it. */
function useDecodeFailure(url: string | null) {
    const [failedUrl, setFailedUrl] = useState<string | null>(null);
    return { failed: !!url && failedUrl === url, fail: () => setFailedUrl(url) };
}

type AssetImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & { src?: string };

export const AssetImage = ({ src, className, style, alt = '', ...rest }: AssetImageProps) => {
    const { url, status } = useAssetUrl(src);
    const decode = useDecodeFailure(url);
    if (status === 'loading') return <Pending className={className} style={style} />;
    if (!url) return <Missing className={className} style={style} />;
    if (decode.failed) return <Missing className={className} style={style} message="This image can’t be shown. The file may be damaged or in an unsupported format." />;
    return <img {...rest} src={url} alt={alt} className={className} style={style} onError={event => { decode.fail(); rest.onError?.(event); }} />;
};

type AssetVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, 'src'> & { src?: string };

export const AssetVideo = ({ src, className, style, ...rest }: AssetVideoProps) => {
    const { url, status } = useAssetUrl(src);
    const decode = useDecodeFailure(url);
    if (status === 'loading') return <Pending className={className} style={style} />;
    if (!url) return <Missing className={className} style={style} />;
    if (decode.failed) return <Missing className={className} style={style} message="This video can’t be played in this browser. The file may be damaged or in an unsupported format." />;
    return <video {...rest} src={url} className={className} style={style} onError={event => { decode.fail(); rest.onError?.(event); }} />;
};
